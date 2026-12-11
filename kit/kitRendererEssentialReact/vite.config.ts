import { defineConfig } from "vite";
import packageJson from "./package.json" with { type: "json" };

const { dependencies, peerDependencies, name } = packageJson;
const packageNames = Object.keys({ ...dependencies, ...peerDependencies });

/**
 * Keep runtime dependencies and peers external — only kit code is bundled.
 * Subpath imports (`react/jsx-runtime`, `react-dom/client`, ...) are external as well.
 * @param id
 */
const external = (id: string): boolean =>
	id === name || packageNames.some((pkgName) => id === pkgName || id.startsWith(`${pkgName}/`));

export default defineConfig({
	build: {
		lib: {
			entry: "src/index.ts",
			formats: ["es"],
			fileName: () => "index.js",
		},
		rolldownOptions: {
			// Keep runtime dependencies and React peers external — only kit code is bundled.
			external,
		},
		sourcemap: true,
	},
});
