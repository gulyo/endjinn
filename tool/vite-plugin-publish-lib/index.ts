import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { collectFiles, normalizeExports, resolvePackageDir } from "./publish.ts";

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

/**
 * Vite plugin that copies the published `dist/` files of a set of workspace libraries into the
 * host project's build output, under `<outputDir>/<name>/`, and writes a `manifest.json` into
 * the build output mapping each library to its `exports.<section>.import` files.
 *
 * The plugin does **not** build the libraries — it only copies their already-built `dist/`
 * files. Turbo (via `dependsOn: ["^build"]`) guarantees the libraries are built before the host
 * project, so their `dist/` folders exist by the time this runs.
 *
 * Only the files referenced by the `exports` field are copied (the public API), plus their
 * `.d.ts`/`.map` siblings and any relative chunks the import files depend on. Runtime
 * dependencies are **not** inlined — the host app provides them.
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
	let outDir = "";

	return {
		name: "@endjinn/vite-plugin-publish-lib",
		configResolved(config) {
			outDir = config.build.outDir;
			if (!path.isAbsolute(outDir)) {
				outDir = path.resolve(config.root, outDir);
			}
		},
		writeBundle() {
			const manifest: Record<string, Record<string, string>> = {};
			const projectRoot = process.cwd();

			for (const libName of options.libraries) {
				const name = libName.split("/").pop() ?? libName;
				const pkgDir = resolvePackageDir(libName, projectRoot);
				if (pkgDir == null) {
					this.warn(`@endjinn/vite-plugin-publish-lib: could not resolve package "${libName}".`);
					continue;
				}

				const pkgJsonPath = path.join(pkgDir, "package.json");
				let pkgJson: PackageJson;
				try {
					pkgJson = JSON.parse(fs.readFileSync(pkgJsonPath, "utf-8")) as PackageJson;
				} catch {
					this.warn(`@endjinn/vite-plugin-publish-lib: could not read "${pkgJsonPath}".`);
					continue;
				}

				if (pkgJson.exports == null) {
					this.warn(`@endjinn/vite-plugin-publish-lib: no "exports" field in "${pkgJsonPath}".`);
					continue;
				}

				const sections = normalizeExports(pkgJson.exports);
				const { files, commonDir } = collectFiles(pkgDir, sections, outDir, outputDir, name);
				for (const { src, dest } of files) {
					fs.mkdirSync(path.dirname(dest), { recursive: true });
					fs.copyFileSync(src, dest);
				}

				const libManifest: Record<string, string> = {};
				for (const [section, value] of Object.entries(sections)) {
					if (value.importFile != null) {
						const rel = path.relative(commonDir, path.resolve(pkgDir, value.importFile)).split(path.sep).join("/");
						libManifest[section] = [outputDir, name, rel].join("/");
					}
				}
				manifest[libName] = libManifest;
			}

			fs.mkdirSync(outDir, { recursive: true });
			fs.writeFileSync(path.join(outDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
		},
	};
}
