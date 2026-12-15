import react from "@vitejs/plugin-react";
import type { UserConfigFn } from "vite";
import stylelintPlugin from "vite-plugin-stylelint";
import { VITE_PLUGIN_STYLELINT_OPTIONS } from "@endjinn/stylelint/vite";
import { APP_BASE, APP_OUT_DIR, APP_PUBLIC_DIR, APP_ROOT, SOURCE_CONDITION } from "./app.constant.ts";
import type { AppReactConfigOptions } from "./AppReactConfigOptions.ts";
import { CSS_MODULES_OPTIONS } from "./cssModules.constant.ts";

/**
 * Vite configuration of a React browser app (`src` is the root, output goes to `dist` next to it).
 *
 * In dev the workspace libraries resolve to their TypeScript source via the `@endjinn/source` export condition (the
 * same condition `@endjinn/typescript` uses for tsc), so error traces and the debugger show readable, unminified
 * code. Production builds keep the built `dist` bundles of the libraries.
 * @param options See {@link AppReactConfigOptions}.
 */
export const defineAppReactConfig =
	({ plugins = [], stylelint = true }: AppReactConfigOptions = {}): UserConfigFn =>
	({ command }) => ({
		root: APP_ROOT,
		base: APP_BASE,
		publicDir: APP_PUBLIC_DIR,
		resolve: command === "serve" ? { conditions: [SOURCE_CONDITION] } : undefined,
		css: { modules: CSS_MODULES_OPTIONS },
		build: {
			outDir: APP_OUT_DIR,
			emptyOutDir: true,
		},
		plugins: [react(), ...(stylelint ? [stylelintPlugin(VITE_PLUGIN_STYLELINT_OPTIONS)] : []), ...plugins],
	});
