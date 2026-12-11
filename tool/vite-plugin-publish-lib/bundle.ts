import { build } from "vite";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { cjsExportNames } from "./cjsExportNames.ts";
import { externalRequirePlugin } from "./externalRequirePlugin.ts";
import { normalizeExports } from "./exports.ts";
import { PEER_ENTRY_ID } from "./peerEntry.constant.ts";
import { peerEntryPlugin } from "./peerEntryPlugin.ts";
import { splitPeerSpecifier } from "./peerSpecifier.ts";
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

/** The number of hex characters to keep from the external-set hash (a short, stable cache key). */
const HASH_PREFIX_LENGTH = 8;

/** The `package.json` `exports` shape, compatible with {@link normalizeExports}. */
type ExportsField = string | Record<string, string | Record<string, unknown> | undefined>;

/**
 * Bundle a peer into a single browser ESM file, reusing the cached result when one already exists
 * for this peer's version. The cache lives in this plugin's `build/` folder (git-ignored), so each
 * `peer@version` is bundled once and reused across every host build.
 *
 * The bundle targets `es2022` ESM (the `@endjinn/typescript/library.json` preset). Angular peers
 * (`angular.json`) would use their preset's target instead — not used yet, so the shared `es2022`
 * target applies. CommonJS peers (e.g. `react`) additionally get named exports generated.
 * @param peer the resolved peer.
 * @param external the bare specifiers to keep external (workspace libs + the other peers).
 * @returns the absolute path of the (cached) bundle file.
 */
export async function bundlePeer(peer: PeerBundle, external: string[]): Promise<string> {
	// The bundle content depends on the external set (which peers stay external), so key the cache
	// by it too — a changed peer set invalidates the cache and forces a correct re-bundle.
	const cacheDir = path.join(CACHE_DIR, externalHash(external));
	const cacheFile = path.join(cacheDir, peer.bundleName);
	if (fs.existsSync(cacheFile)) {
		return cacheFile;
	}
	fs.mkdirSync(cacheDir, { recursive: true });
	// A CommonJS entry would bundle to `export default` only; a virtual wrapper adds its named exports.
	const names = cjsExportNames(peer.entryFile);
	await build({
		configFile: false,
		root: peer.pkgDir,
		plugins: [externalRequirePlugin(external), ...(names == null ? [] : [peerEntryPlugin(peer.entryFile, names)])],
		logLevel: "warn",
		define: { [NODE_ENV_DEFINE_KEY]: JSON.stringify("production") },
		build: {
			lib: {
				entry: names == null ? peer.entryFile : PEER_ENTRY_ID,
				formats: ["es"],
				fileName: () => peer.bundleName,
			},
			outDir: cacheDir,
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
 * Resolve a peer dependency's version and entry file.
 * @param peerName the peer specifier: a package name (e.g. `rxjs`, `@reduxjs/toolkit`) or one of its
 * subpath entries (e.g. `react/jsx-runtime`).
 * @param projectRoot the directory that contains `node_modules`.
 * @returns the resolved peer, or `null` if it cannot be resolved.
 */
export function resolvePeer(peerName: string, projectRoot: string): PeerBundle | null {
	const { packageName, section } = splitPeerSpecifier(peerName);
	const pkgDir = resolvePackageDir(packageName, projectRoot);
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
		entryFile: resolveEntryFile(pkgDir, pkgJson.exports, section),
		bundleName: `${safeName(peerName)}@${version}.js`,
	};
}

/**
 * A short, stable hash of the external set, used to key the bundle cache so a changed peer set
 * (e.g. adding a package to the `peers` option) invalidates previously-bundled peers.
 */
function externalHash(external: string[]): string {
	const canonical = [...new Set(external)].sort().join("\0");
	return createHash("sha256").update(canonical).digest("hex").slice(0, HASH_PREFIX_LENGTH);
}

/** Resolve the entry file (absolute) of a peer's `exports` section; `.` falls back to `index.js`. */
function resolveEntryFile(pkgDir: string, exportsField: ExportsField | undefined, section: string): string {
	const fallback = section === "." ? "index.js" : `${section}.js`;
	if (exportsField == null) {
		return path.join(pkgDir, fallback);
	}
	const sections = normalizeExports(exportsField);
	const importFile = section in sections ? sections[section].importFile : undefined;
	return importFile == null ? path.join(pkgDir, fallback) : path.resolve(pkgDir, importFile);
}

/** Sanitize a package name into a file-system-safe token (`@scope/name` -> `scope-name`). */
function safeName(peerName: string): string {
	return peerName.replace(/^@/, "").replace(/\//g, "-");
}
