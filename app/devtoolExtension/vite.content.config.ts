import { defineConfig } from "vite";

/**
 * The content script: Chrome does not load content scripts as ES modules, so it is one self-contained IIFE file
 * (`dist/content.js`), built after the main build into the same folder.
 */
export default defineConfig({
	build: {
		emptyOutDir: false,
		outDir: "dist",
		sourcemap: true,
		lib: {
			entry: "src/entry/content.ts",
			fileName: () => "content.js",
			formats: ["iife"],
			name: "EndjinnDevtoolsContent",
		},
	},
});
