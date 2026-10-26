import { defineConfig } from "vite";

export default defineConfig({
	build: {
		lib: {
			entry: "src/index.ts",
			formats: ["es"],
			fileName: () => "index.js",
		},
		rollupOptions: {
			// Keep runtime dependencies external — only dependency-injection code is bundled.
			external: (id) => id === "@endjinn/interface" || id === "@endjinn/dependency-injection" || id === "@endjinn/util",
		},
		sourcemap: true,
	},
});
