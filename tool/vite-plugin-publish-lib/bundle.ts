import { build } from "vite";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { normalizeExports } from "./exports.ts";
import { resolvePackageDir } from "./publish.ts";

/** A resolved npm peer, ready to be bundled into a single browser ESM file. */
export interface PeerBundle {
	/** The versioned output file name (e.g. `reduxjs-toolkit@2.15.0.js`). */
	bundleName: string;
	/** The absolute path of the peer's ESM entry file. */
	entryFile: string;
	/** The peer's package name (e.g. `@reduxjs/toolkit`). */
	name: string;
	/** The absolute path of the peer's package directory. */
	pkgDir: string;
	/** The peer's version (from its `package.json`). */
	version: string;
}

/** The git-ignored cache directory (inside this plugin package) for bundled peers. */
const CACHE_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "build");

/** The Vite `define` key for the runtime environment (a dotted global, not a camelCase identifier). */
const NODE_ENV_DEFINE_KEY = "process.env.NODE_ENV";

/** The `package.json` `exports` shape, compatible with {@link normalizeExports}. */
type ExportsField = string | Record<string, string | Record<string, unknown> | undefined>;

/**
 * Bundle a peer into a single browser ESM file, reusing the cached result when one already exists
 * for this peer's version. The cache lives in this plugin's `build/` folder (git-ignored), so each
 * `peer@version` is bundled once and reused across every host build.
 *
 * The bundle targets `es2022` ESM (the `@endjinn/typescript/library.json` preset). Peers that are
 * React (`react.json`) or Angular (`angular.json`) would use their preset's target instead — not used
 * yet, so the shared `es2022` target applies.
 * @param peer the resolved peer.
 * @param external the bare specifiers to keep external (workspace libs + the other peers).
 * @returns the absolute path of the (cached) bundle file.
 */
export async function bundlePeer(peer: PeerBundle, external: string[]): Promise<string> {
	const cacheFile = path.join(CACHE_DIR, peer.bundleName);
	if (fs.existsSync(cacheFile)) {
		return cacheFile;
	}
	fs.mkdirSync(CACHE_DIR, { recursive: true });
	await build({
		configFile: false,
		root: peer.pkgDir,
		logLevel: "warn",
		define: { [NODE_ENV_DEFINE_KEY]: JSON.stringify("production") },
		build: {
			lib: {
				entry: peer.entryFile,
				formats: ["es"],
				fileName: () => peer.bundleName,
			},
			outDir: CACHE_DIR,
			emptyOutDir: false,
			target: "es2022",
			minify: true,
			sourcemap: false,
			cssCodeSplit: false,
			rolldownOptions: {
				external: (id: string) => external.some((name) => id === name || id.startsWith(`${name}/`)),
				output: { codeSplitting: false },
			},
		},
	});
	return cacheFile;
}

/**
 * Resolve a peer dependency's version and ESM entry file.
 * @param peerName the peer package name (e.g. `rxjs` or `@reduxjs/toolkit`).
 * @param projectRoot the directory that contains `node_modules`.
 * @returns the resolved peer, or `null` if it cannot be resolved.
 */
export function resolvePeer(peerName: string, projectRoot: string): PeerBundle | null {
	const pkgDir = resolvePackageDir(peerName, projectRoot);
	if (pkgDir == null) {
		return null;
	}
	let pkgJson: { version?: string; exports?: ExportsField };
	try {
		pkgJson = JSON.parse(fs.readFileSync(path.join(pkgDir, "package.json"), "utf-8")) as {
			version?: string;
			exports?: ExportsField;
		};
	} catch {
		return null;
	}
	const version = pkgJson.version ?? "0.0.0";
	return {
		name: peerName,
		version,
		pkgDir,
		entryFile: resolveEntryFile(pkgDir, pkgJson.exports),
		bundleName: `${safeName(peerName)}@${version}.js`,
	};
}

/** Resolve the peer's ESM entry file (absolute) from its `exports` field. */
function resolveEntryFile(pkgDir: string, exportsField: ExportsField | undefined): string {
	if (exportsField == null) {
		return path.join(pkgDir, "index.js");
	}
	const sections = normalizeExports(exportsField);
	const importFile = "." in sections ? sections["."].importFile : undefined;
	return importFile == null ? path.join(pkgDir, "index.js") : path.resolve(pkgDir, importFile);
}

/** Sanitize a package name into a file-system-safe token (`@scope/name` -> `scope-name`). */
function safeName(peerName: string): string {
	return peerName.replace(/^@/, "").replace(/\//g, "-");
}
