import { defineAppReactConfig } from "@endjinn/vite-config";
import { defineConfig, mergeConfig } from "vite";

/**
 * Extension pages (DevTools page, panel) and the background service worker. Entry files keep stable names, because
 * `resource/manifest.json` refers to them. The content script is a separate build (`vite.content.config.ts`).
 */
export default defineConfig((env) =>
	mergeConfig(defineAppReactConfig({ stylelint: false })(env), {
		build: {
			rolldownOptions: {
				input: {
					background: "src/entry/background.ts",
					devtools: "src/devtools.html",
					panel: "src/panel.html",
				},
				output: {
					entryFileNames: "[name].js",
				},
			},
		},
	}),
);
