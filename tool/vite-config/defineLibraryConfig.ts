import type { UserConfig } from "vite";
import cssInjectedByJs from "vite-plugin-css-injected-by-js";
import stylelintPlugin from "vite-plugin-stylelint";
import { VITE_PLUGIN_STYLELINT_OPTIONS } from "@endjinn/stylelint/vite";
import { CSS_MODULES_OPTIONS } from "./cssModules.constant.ts";
import { createExternal } from "./createExternal.ts";
import { LIBRARY_ENTRY, LIBRARY_FILE_NAME } from "./library.constant.ts";
import type { LibraryConfigOptions } from "./LibraryConfigOptions.ts";

/**
 * Vite configuration of a published library: one ES module (`dist/index.js`) with sourcemaps, runtime dependencies
 * and peers external. CSS modules are supported; their styles are injected by the bundle itself, so a library is
 * still a single file that the app loads through the import map.
 * @param options See {@link LibraryConfigOptions}.
 */
export const defineLibraryConfig = ({
	packageJson,
	plugins = [],
	stylelint = false,
}: LibraryConfigOptions): UserConfig => ({
	plugins: [...(stylelint ? [stylelintPlugin(VITE_PLUGIN_STYLELINT_OPTIONS)] : []), cssInjectedByJs(), ...plugins],
	css: { modules: CSS_MODULES_OPTIONS },
	build: {
		lib: {
			entry: LIBRARY_ENTRY,
			formats: ["es"],
			fileName: () => LIBRARY_FILE_NAME,
		},
		rolldownOptions: {
			external: createExternal(packageJson),
		},
		sourcemap: true,
	},
});
