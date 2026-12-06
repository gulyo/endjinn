import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { HtmlTagDescriptor, Plugin } from "vite";
import { resolvePeer } from "./bundle.ts";
import { collectPeerDeps, resolveDependencyClosure } from "./publish.ts";
import { runPublish } from "./runPublish.ts";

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

/** The number of random bytes behind the per-build cache-busting id (4 bytes → 8 hex characters). */
const BUILD_ID_BYTES = 4;

/** MIME types keyed by extension (without the leading dot). */
const MIME_TYPES: Record<string, string> = {
	json: "application/json",
	js: "application/javascript",
	map: "application/json",
};

/**
 * Vite plugin that publishes a set of workspace libraries (and their transitive workspace
 * dependencies) into the host project's build output, under `<outputDir>/<name>_<id>/`, and bundles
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
	// One shared cache-busting id per build (a short random hex token): every published library folder
	// gets a fresh name on each build, so the browser never serves a stale copy of a rebuilt library.
	const buildId = randomBytes(BUILD_ID_BYTES).toString("hex");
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
				importMap[libName] = `./${outputDir}/${name}_${buildId}/index.js`;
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
			await runPublish(outDir, outputDir, peerDir, allLibraries, allPeers, importMap, buildId, (msg) => {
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
			await runPublish(outDir, outputDir, peerDir, allLibraries, allPeers, importMap, buildId, (msg) => {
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
