import { defineConfig } from "vite";
import packageJson from "./package.json" with { type: "json" };

const { dependencies, peerDependencies, name } = packageJson;
const deps = { ...dependencies, ...peerDependencies };

/**
 * Keep runtime dependencies external — only design code is bundled.
 * @param id
 */
const external = (id: string): boolean => id === name || !!Object.keys(deps).find((pkgName) => pkgName === id);

export default defineConfig({
	build: {
		lib: {
			entry: "src/index.ts",
			formats: ["es"],
			fileName: () => "index.js",
		},
		rolldownOptions: {
			// Keep runtime dependencies external — only communication-rxjs code is bundled.
			external,
		},
		sourcemap: true,
	},
});
