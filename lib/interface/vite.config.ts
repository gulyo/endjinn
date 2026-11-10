import { defineConfig } from "vite";
import { name } from "./package.json" with { type: "json" };

/**
 * Keep runtime dependencies external — only design code is bundled.
 * @param id
 */
const external = (id: string): boolean => id === name;

export default defineConfig({
	build: {
		lib: {
			entry: "src/index.ts",
			formats: ["es"],
			fileName: () => "index.js",
		},
		rollupOptions: {
			// Keep runtime dependencies external — only package code is bundled.
			external,
		},
		sourcemap: true,
	},
});
