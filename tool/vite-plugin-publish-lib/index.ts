import fs from "node:fs";
import path from "node:path";
import type { HtmlTagDescriptor, Plugin } from "vite";
import { bundlePeer, resolvePeer } from "./bundle.ts";
import { normalizeExports } from "./exports.ts";
import { collectFiles, collectPeerDeps, resolveDependencyClosure, resolvePackageDir } from "./publish.ts";

/** Options of the `@endjinn/vite-plugin-publish-lib` Vite plugin. */
export interface PublishLibOptions {
	/** The workspace libraries to publish (copy) into the host project's build output. */
	libraries: string[];
	/** The sub-directory (relative to the build `outDir`) the libraries are published into. Default: `lib`. */
	outputDir?: string;
	/**
	 * Extra third-party packages to **bundle** into single browser ESM files (alongside the peers
	 * auto-collected from the libraries' `peerDependencies`). Use this for a package your app
	 * imports as an npm dependency that is neither a monorepo library nor a declared peer of one
	 * (e.g. `"zone.js"`). These are bundled — not copied — so they are browser-ready.
	 */
	peers?: string[];
}

/** The `package.json` shape the plugin reads (only the `exports` field matters). */
interface PackageJson {
	exports?: string | Record<string, string | Record<string, string> | undefined>;
}

/** MIME types keyed by extension (without the leading dot). */
const MIME_TYPES: Record<string, string> = {
	json: "application/json",
	js: "application/javascript",
	map: "application/json",
};

/**
 * Vite plugin that publishes a set of workspace libraries (and their transitive workspace
 * dependencies) into the host project's build output, under `<outputDir>/<name>/`, and bundles
 * their peer dependencies — plus any explicitly-listed `peers` — into single browser-ready ESM
 * files under `peer/<name>@<version>.js`. Writes a `manifest.json` and an `importmap.json` into the
 * build output.
 *
 * The plugin does **not** build the workspace libraries — it only copies their already-built
 * `dist/` files. Turbo (via `dependsOn: ["^build"]`) guarantees the libraries are built before the
 * host project, so their `dist/` folders exist by the time this runs.
 *
 * Only the files referenced by the `exports` field are copied (the public API), plus their
 * `.d.ts`/`.map` siblings and any relative chunks the import files depend on. Peer dependencies
 * are bundled (via Vite `build()`) into one self-contained ESM file each, cached by `name@version`.
 *
 * The plugin also injects a `<script type="importmap">` into the HTML so the browser can resolve
 * bare specifiers (workspace and peer) to the published URLs.
 *
 * During dev, the plugin serves `manifest.json`, `importmap.json`, and the published files
 * via a dev-server middleware.
 *
 * Example:
 *
 * ```
 * import publishLib from "@endjinn/vite-plugin-publish-lib";
 *
 * export default defineConfig({
 * 	plugins: [publishLib({ libraries: ["@endjinn/design"] })],
 * });
 * ```
 */
export default function publishLib(options: PublishLibOptions): Plugin {
	const outputDir = options.outputDir ?? "lib";
	const peerDir = "peer";
	let outDir = "";
	let allLibraries: string[] = [];
	let allPeers: string[] = [];
	let importMap: Record<string, string> = {};

	return {
		name: "@endjinn/vite-plugin-publish-lib",
		config() {
			return {
				build: {
					rolldownOptions: {
						// Keep every published library (and its transitive workspace deps + peers) OUT of the
						// host bundle so the browser resolves them via the importmap — one shared copy of each,
						// no double-bundling. The `external` function is invoked by Rolldown during the build,
						// i.e. after `configResolved` has populated `allLibraries` / `allPeers`.
						external: (id: string) => allLibraries.includes(id) || allPeers.includes(id),
					},
				},
			};
		},
		configResolved(config) {
			outDir = config.build.outDir;
			if (!path.isAbsolute(outDir)) {
				outDir = path.resolve(config.root, outDir);
			}
			const projectRoot = process.cwd();
			allLibraries = resolveDependencyClosure(options.libraries, projectRoot);
			// Peers = auto-collected from the libraries' peerDependencies, plus any explicitly-listed
			// `peers` (third-party packages to bundle), deduplicated.
			allPeers = [...new Set([...collectPeerDeps(allLibraries, projectRoot), ...(options.peers ?? [])])];
			importMap = {};
			for (const libName of allLibraries) {
				const name = libName.split("/").pop() ?? libName;
				importMap[libName] = `./${outputDir}/${name}/index.js`;
			}
			for (const peerName of allPeers) {
				const peer = resolvePeer(peerName, projectRoot);
				if (peer != null) {
					importMap[peerName] = `./${peerDir}/${peer.bundleName}`;
				}
			}
		},
		transformIndexHtml(): HtmlTagDescriptor[] {
			if (Object.keys(importMap).length === 0) {
				return [];
			}
			return [
				{
					tag: "script",
					attrs: { type: "importmap" },
					children: JSON.stringify({ imports: importMap }),
					injectTo: "head-prepend",
				},
			];
		},
		async configureServer(server) {
			await runPublish(outDir, outputDir, peerDir, allLibraries, allPeers, importMap, (msg) => {
				server.config.logger.warn(msg);
			});
			server.middlewares.use((req, res, next) => {
				const pathname = new URL(req.url ?? "", "http://localhost").pathname;
				if (
					pathname === "/manifest.json" ||
					pathname === "/importmap.json" ||
					pathname.startsWith(`/${outputDir}/`) ||
					pathname.startsWith(`/${peerDir}/`)
				) {
					const filePath = path.resolve(outDir, pathname.slice(1));
					if (filePath.startsWith(outDir + path.sep) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
						res.setHeader("Content-Type", mimeFor(filePath));
						fs.createReadStream(filePath).pipe(res);
						return;
					}
				}
				next();
			});
		},
		async writeBundle() {
			await runPublish(outDir, outputDir, peerDir, allLibraries, allPeers, importMap, (msg) => {
				this.warn(msg);
			});
		},
	};
}

/** Resolve the `Content-Type` for a published file. */
function mimeFor(filePath: string): string {
	if (filePath.endsWith(".d.ts")) {
		return "text/plain";
	}
	return MIME_TYPES[path.extname(filePath).slice(1)] ?? "application/octet-stream";
}

/**
 * Publish a single package (workspace lib or peer dep) into the output directory.
 */
function publishPackage(
	pkgName: string,
	subDir: string,
	outDir: string,
	manifest: Record<string, Record<string, string>>,
	projectRoot: string,
	warn: (msg: string) => void,
): void {
	const name = pkgName.split("/").pop() ?? pkgName;
	const pkgDir = resolvePackageDir(pkgName, projectRoot);
	if (pkgDir == null) {
		warn(`@endjinn/vite-plugin-publish-lib: could not resolve package "${pkgName}".`);
		return;
	}

	const pkgJsonPath = path.join(pkgDir, "package.json");
	let pkgJson: PackageJson;
	try {
		pkgJson = JSON.parse(fs.readFileSync(pkgJsonPath, "utf-8")) as PackageJson;
	} catch {
		warn(`@endjinn/vite-plugin-publish-lib: could not read "${pkgJsonPath}".`);
		return;
	}

	if (pkgJson.exports == null) {
		warn(`@endjinn/vite-plugin-publish-lib: no "exports" field in "${pkgJsonPath}".`);
		return;
	}

	const sections = normalizeExports(pkgJson.exports);
	const { files, commonDir } = collectFiles(pkgDir, sections, outDir, subDir, name);
	for (const { src, dest } of files) {
		fs.mkdirSync(path.dirname(dest), { recursive: true });
		fs.copyFileSync(src, dest);
	}

	const libManifest: Record<string, string> = {};
	for (const [section, value] of Object.entries(sections)) {
		if (value.importFile != null) {
			const rel = path.relative(commonDir, path.resolve(pkgDir, value.importFile)).split(path.sep).join("/");
			libManifest[section] = [subDir, name, rel].join("/");
		}
	}
	manifest[pkgName] = libManifest;
}

/**
 * Bundle a single peer dependency into one browser ESM file (via {@link bundlePeer}) and copy the
 * result into the output directory. The bundle is cached by `peer@version`, so it is produced once
 * and reused across every host build.
 */
async function publishPeer(
	peerName: string,
	peerDir: string,
	outDir: string,
	manifest: Record<string, Record<string, string>>,
	projectRoot: string,
	external: string[],
	warn: (msg: string) => void,
): Promise<void> {
	const peer = resolvePeer(peerName, projectRoot);
	if (peer == null) {
		warn(`@endjinn/vite-plugin-publish-lib: could not resolve peer "${peerName}".`);
		return;
	}
	try {
		const cacheFile = await bundlePeer(peer, external);
		const dest = path.join(outDir, peerDir, peer.bundleName);
		fs.mkdirSync(path.dirname(dest), { recursive: true });
		fs.copyFileSync(cacheFile, dest);
		const peerManifest: Record<string, string> = {};
		peerManifest["."] = `${peerDir}/${peer.bundleName}`;
		manifest[peerName] = peerManifest;
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		warn(`@endjinn/vite-plugin-publish-lib: failed to bundle peer "${peerName}": ${message}`);
	}
}

/**
 * Run the publish logic: copy the workspace libraries, bundle the peer dependencies into single
 * browser ESM files, and write `manifest.json` and `importmap.json` into the `outDir`.
 */
async function runPublish(
	outDir: string,
	outputDir: string,
	peerDir: string,
	allLibraries: string[],
	allPeers: string[],
	importMap: Record<string, string>,
	warn: (msg: string) => void,
): Promise<void> {
	const manifest: Record<string, Record<string, string>> = {};
	const projectRoot = process.cwd();
	const external = [...allLibraries, ...allPeers];

	for (const libName of allLibraries) {
		publishPackage(libName, outputDir, outDir, manifest, projectRoot, warn);
	}
	for (const peerName of allPeers) {
		await publishPeer(peerName, peerDir, outDir, manifest, projectRoot, external, warn);
	}

	fs.mkdirSync(outDir, { recursive: true });
	fs.writeFileSync(path.join(outDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
	fs.writeFileSync(path.join(outDir, "importmap.json"), `${JSON.stringify({ imports: importMap }, null, 2)}\n`);
}
