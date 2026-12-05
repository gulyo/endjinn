import fs from "node:fs";
import path from "node:path";
import type { HtmlTagDescriptor, Plugin } from "vite";
import {
	collectFiles,
	collectPeerDeps,
	normalizeExports,
	resolveDependencyClosure,
	resolvePackageDir,
} from "./publish.ts";

/** Options of the `@endjinn/vite-plugin-publish-lib` Vite plugin. */
export interface PublishLibOptions {
	/** The workspace libraries to publish (copy) into the host project's build output. */
	libraries: string[];
	/** The sub-directory (relative to the build `outDir`) the libraries are published into. Default: `lib`. */
	outputDir?: string;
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
 * Vite plugin that copies the published `dist/` files of a set of workspace libraries (and their
 * transitive workspace dependencies) into the host project's build output, under
 * `<outputDir>/<name>/`, and copies peer dependencies into `peer/<name>/`. Writes a
 * `manifest.json` and an `importmap.json` into the build output.
 *
 * The plugin does **not** build the libraries — it only copies their already-built `dist/`
 * files. Turbo (via `dependsOn: ["^build"]`) guarantees the libraries are built before the host
 * project, so their `dist/` folders exist by the time this runs.
 *
 * Only the files referenced by the `exports` field are copied (the public API), plus their
 * `.d.ts`/`.map` siblings and any relative chunks the import files depend on. Runtime
 * dependencies are **not** inlined — the host app provides them.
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
		configResolved(config) {
			outDir = config.build.outDir;
			if (!path.isAbsolute(outDir)) {
				outDir = path.resolve(config.root, outDir);
			}
			const projectRoot = process.cwd();
			allLibraries = resolveDependencyClosure(options.libraries, projectRoot);
			allPeers = collectPeerDeps(allLibraries, projectRoot);
			importMap = {};
			for (const libName of allLibraries) {
				const name = libName.split("/").pop() ?? libName;
				importMap[libName] = `./${outputDir}/${name}/index.js`;
			}
			for (const peerName of allPeers) {
				const shortName = peerName.split("/").pop() ?? peerName;
				importMap[peerName] = `./${peerDir}/${shortName}/${resolveEntryFile(peerName, projectRoot)}`;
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
		configureServer(server) {
			runPublish(outDir, outputDir, peerDir, allLibraries, allPeers, importMap, (msg) => {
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
		writeBundle() {
			runPublish(outDir, outputDir, peerDir, allLibraries, allPeers, importMap, (msg) => {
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
 * Determine the entry file's path relative to the package's "dist root" (commonDir).
 * Used to build the import map URL for a peer dependency.
 * @param peerName the peer dependency package name.
 * @param projectRoot the directory that contains `node_modules`.
 * @returns the relative entry file path (e.g. `index.js` or `index.browser.js`).
 */
function resolveEntryFile(peerName: string, projectRoot: string): string {
	const pkgDir = resolvePackageDir(peerName, projectRoot);
	if (pkgDir == null) {
		return "index.js";
	}
	try {
		const pkgJson = JSON.parse(fs.readFileSync(path.join(pkgDir, "package.json"), "utf-8")) as PackageJson;
		if (pkgJson.exports == null) {
			return "index.js";
		}
		const sections = normalizeExports(pkgJson.exports);
		const importFile = "." in sections ? sections["."].importFile : undefined;
		if (importFile == null) {
			return "index.js";
		}
		const { commonDir } = collectFiles(pkgDir, sections, "/tmp", "placeholder", "placeholder");
		return path.relative(commonDir, path.resolve(pkgDir, importFile)).split(path.sep).join("/");
	} catch {
		return "index.js";
	}
}

/**
 * Run the publish logic: copy library and peer dependency files, and write `manifest.json`
 * and `importmap.json` into the `outDir`.
 */
function runPublish(
	outDir: string,
	outputDir: string,
	peerDir: string,
	allLibraries: string[],
	allPeers: string[],
	importMap: Record<string, string>,
	warn: (msg: string) => void,
): void {
	const manifest: Record<string, Record<string, string>> = {};
	const projectRoot = process.cwd();

	for (const libName of allLibraries) {
		publishPackage(libName, outputDir, outDir, manifest, projectRoot, warn);
	}
	for (const peerName of allPeers) {
		publishPackage(peerName, peerDir, outDir, manifest, projectRoot, warn);
	}

	fs.mkdirSync(outDir, { recursive: true });
	fs.writeFileSync(path.join(outDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
	fs.writeFileSync(path.join(outDir, "importmap.json"), `${JSON.stringify({ imports: importMap }, null, 2)}\n`);
}
