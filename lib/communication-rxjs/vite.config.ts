import { defineConfig } from "vite";

export default defineConfig({
	build: {
		lib: {
			entry: "src/index.ts",
			formats: ["es"],
			fileName: () => "index.js",
		},
		rollupOptions: {
			// Keep runtime dependencies external — only communication-rxjs code is bundled.
			external: (id) =>
				id === "@endjinn/interface" || id === "@endjinn/communication-rxjs" || id === "@endjinn/util" || id === "rxjs",
		},
		sourcemap: true,
	},
});
