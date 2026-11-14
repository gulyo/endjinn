import { defineConfig } from "vite";
import packageJson from "./package.json" with { type: "json" };

const { dependencies, name } = packageJson;

/**
 * Keep runtime dependencies external — only design code is bundled.
 * @param id
 */
const external = (id: string): boolean => id === name || !!Object.keys(dependencies).find((pkgName) => pkgName === id);

export default defineConfig({
	build: {
		lib: {
			entry: "src/index.ts",
			formats: ["es"],
			fileName: () => "index.js",
		},
		rolldownOptions: {
			// Keep runtime dependencies external — only dependency-injection code is bundled.
			external,
		},
		sourcemap: true,
	},
});
