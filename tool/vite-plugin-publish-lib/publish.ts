import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

/** One export section of a library's `package.json` `exports` field. */
export interface ExportSection {
	/** The `import` (ESM) file, relative to the package root (e.g. `./dist/index.js`). */
	importFile?: string;
	/** The `types` (declaration) file, relative to the package root (e.g. `./dist/index.d.ts`). */
	typesFile?: string;
}

/** The result of collecting one library's files to publish. */
export interface PublishResult {
	/** The deepest directory common to every file (the "dist root") the files are relative to. */
	commonDir: string;
	/** The `{ src, dest }` absolute-path pairs to copy. */
	files: Array<{ src: string; dest: string }>;
}

/**
 * Collect the files to publish for one library.
 *
 * Starts from the `import` and `types` files declared in the `exports` field (the public API
 * entries) and then takes the **transitive closure** of their relative references, so the whole
 * declaration graph (`.d.ts`) and any code-split chunks the entries depend on are included. This
 * keeps the copy precise (only the public API, not internal files) while guaranteeing nothing the
 * public API references is dropped.
 *
 * Files are laid out relative to their deepest common directory (the "dist root"), so a lib whose
 * entries live in `dist/` is published as `<outputDir>/<name>/…` rather than `…/<name>/dist/…`.
 * @param pkgDir the absolute path of the package directory.
 * @param sections the normalized export sections.
 * @param outDir the absolute path of the host project's build output directory.
 * @param outputDir the sub-directory (relative to `outDir`) the library is published into.
 * @param name the library's short name (package name without scope).
 */
export function collectFiles(
	pkgDir: string,
	sections: Record<string, ExportSection>,
	outDir: string,
	outputDir: string,
	name: string,
): PublishResult {
	const srcs = new Set<string>();
	const toScan: string[] = [];
	const add = (src: string): void => {
		if (!fs.existsSync(src) || srcs.has(src)) {
			return;
		}
		srcs.add(src);
		if (/\.(js|ts)$/.test(src)) {
			toScan.push(src);
		}
	};

	// Seed with the import + types files declared in the exports field (the public API entries).
	for (const section of Object.values(sections)) {
		if (section.importFile != null) {
			add(path.resolve(pkgDir, section.importFile));
			add(`${path.resolve(pkgDir, section.importFile)}.map`);
		}
		if (section.typesFile != null) {
			add(path.resolve(pkgDir, section.typesFile));
			add(`${path.resolve(pkgDir, section.typesFile)}.map`);
		}
	}

	// Transitive closure: pull in every relative file the collected JS / declaration files
	// reference, so nothing the public API depends on (e.g. the .d.ts graph) is dropped.
	let index = 0;
	while (index < toScan.length) {
		const file = toScan[index];
		index += 1;
		for (const ref of findRelativeRefs(file)) {
			const resolved = resolveRef(path.dirname(file), ref, pkgDir);
			if (resolved != null) {
				add(resolved);
				add(`${resolved}.map`);
			}
		}
	}

	const commonDir = longestCommonDir([...srcs]);
	const files = [...srcs].map((src) => ({
		src,
		dest: path.join(outDir, outputDir, name, path.relative(commonDir, src)),
	}));
	return { commonDir, files };
}

/**
 * Collect the unique set of peer dependencies across a set of workspace packages.
 * @param libraries the workspace package names to inspect.
 * @param projectRoot the directory that contains `node_modules`.
 * @returns the deduplicated list of peer dependency package names.
 */
export function collectPeerDeps(libraries: string[], projectRoot: string): string[] {
	const peers = new Set<string>();
	for (const libName of libraries) {
		const pkgDir = resolvePackageDir(libName, projectRoot);
		if (pkgDir == null) {
			continue;
		}
		try {
			const pkgJson = JSON.parse(fs.readFileSync(path.join(pkgDir, "package.json"), "utf-8")) as {
				peerDependencies?: Record<string, string>;
			};
			for (const depName of Object.keys(pkgJson.peerDependencies ?? {})) {
				peers.add(depName);
			}
		} catch {
			// Unreadable package.json — skip.
		}
	}
	return [...peers];
}

/**
 * Normalize a `package.json` `exports` field into a map of section → `{ importFile, typesFile }`.
 * Handles both the simple string form (`"./dist/index.js"`) and the advanced conditions-object
 * form (`{ import: "./dist/index.js", types: "./dist/index.d.ts" }`).
 * @param exportsField the raw `exports` field of a `package.json`.
 */
export function normalizeExports(
	exportsField: string | Record<string, string | Record<string, string | undefined> | undefined>,
): Record<string, ExportSection> {
	const sections: Record<string, ExportSection> = {};
	if (typeof exportsField === "string") {
		sections["."] = { importFile: exportsField };
		return sections;
	}
	for (const [section, value] of Object.entries(exportsField)) {
		if (typeof value === "string") {
			sections[section] = { importFile: value };
		} else if (value != null && typeof value === "object") {
			sections[section] = {
				importFile: value["import"] ?? value["browser"] ?? value["default"],
				typesFile: value["types"],
			};
		}
	}
	return sections;
}

/**
 * Compute the transitive closure of workspace dependencies for a set of packages.
 *
 * Starts from the given libraries and follows every `workspace:*` entry in their `dependencies`,
 * recursively, until no new packages are found. Non-workspace dependencies (e.g. `catalog:` or
 * fixed-version third-party packages) are ignored — they are provided by the host app.
 * @param libraries the initial package names (e.g. `["@endjinn/design"]`).
 * @param projectRoot the directory that contains `node_modules`.
 * @returns the full set of workspace package names (including the initial ones), deduplicated.
 */
export function resolveDependencyClosure(libraries: string[], projectRoot: string): string[] {
	const seen = new Set<string>();
	const queue = [...libraries];

	while (queue.length > 0) {
		const name = queue.shift();
		if (name == null || seen.has(name)) {
			continue;
		}
		seen.add(name);

		const pkgDir = resolvePackageDir(name, projectRoot);
		if (pkgDir == null) {
			continue;
		}
		try {
			const pkgJson = JSON.parse(fs.readFileSync(path.join(pkgDir, "package.json"), "utf-8")) as {
				dependencies?: Record<string, string>;
			};
			for (const [depName, depVersion] of Object.entries(pkgJson.dependencies ?? {})) {
				if (depVersion.startsWith("workspace:") && !seen.has(depName)) {
					queue.push(depName);
				}
			}
		} catch {
			// Unreadable package.json — skip its dependencies.
		}
	}

	return [...seen];
}

/**
 * Resolve a package name to its real directory, following the pnpm `node_modules` symlink.
 * Tries a direct `node_modules` lookup first, then falls back to Node.js module resolution
 * (which follows pnpm's symlink chain for peer dependencies).
 * @param libName the package name (e.g. `@endjinn/design` or `tslog`).
 * @param projectRoot the directory that contains `node_modules` (the host project root).
 * @returns the absolute real path of the package directory, or `null` if it cannot be resolved.
 */
export function resolvePackageDir(libName: string, projectRoot: string): string | null {
	const nodeModulesPath = path.join(projectRoot, "node_modules", ...libName.split("/"));
	try {
		return fs.realpathSync(nodeModulesPath);
	} catch {
		// Fall through to Node.js resolution.
	}
	try {
		const req = createRequire(path.join(projectRoot, "index.js"));
		const resolvedMain = fs.realpathSync(req.resolve(libName));
		let dir = path.dirname(resolvedMain);
		const root = path.parse(dir).root;
		while (dir !== root) {
			if (fs.existsSync(path.join(dir, "package.json"))) {
				return dir;
			}
			dir = path.dirname(dir);
		}
	} catch {
		// Cannot resolve.
	}
	return null;
}

/** Extract the relative (`./…`) module specifiers a JS or declaration file references. */
function findRelativeRefs(file: string): string[] {
	let content: string;
	try {
		content = fs.readFileSync(file, "utf-8");
	} catch {
		return [];
	}
	const refs: string[] = [];
	// A relative specifier after `from "…"` (import/export … from) or `import("…")`.
	const regex = /(?:from\s*|import\(\s*)["'](\.[^"']+)["']/g;
	for (const match of content.matchAll(regex)) {
		refs.push(match[1]);
	}
	return refs;
}

/** Compute the deepest directory that is a prefix of every path (the "dist root"). */
function longestCommonDir(paths: string[]): string {
	if (paths.length === 0) {
		return "";
	}
	const dirs = paths.map((p) => path.dirname(p));
	let common = dirs[0];
	for (const dir of dirs.slice(1)) {
		while (common !== path.parse(common).root && dir !== common && !dir.startsWith(`${common}${path.sep}`)) {
			common = path.dirname(common);
		}
	}
	return common;
}

/**
 * Resolve a relative module specifier (e.g. `./Design` or `./theme`) to a concrete file inside the
 * package, trying the common ESM/declaration extensions and index files.
 * @param baseDir the directory the specifier is relative to.
 * @param ref the relative specifier (e.g. `./Design`).
 * @param pkgDir the absolute path of the package directory (resolved files must stay inside it).
 * @returns the absolute path of the resolved file, or `null` if it cannot be resolved.
 */
function resolveRef(baseDir: string, ref: string, pkgDir: string): string | null {
	const candidates = [
		ref,
		`${ref}.js`,
		`${ref}.d.ts`,
		`${ref}.ts`,
		`${ref}/index.js`,
		`${ref}/index.d.ts`,
		`${ref}/index.ts`,
	];
	for (const candidate of candidates) {
		const resolved = path.resolve(baseDir, candidate);
		if (resolved.startsWith(`${pkgDir}${path.sep}`) && fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
			return resolved;
		}
	}
	return null;
}
