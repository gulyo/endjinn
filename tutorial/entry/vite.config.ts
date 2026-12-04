import { defineConfig } from "vite";
import publishLib from "@endjinn/vite-plugin-publish-lib";

export default defineConfig({
	root: "src",
	base: "./",
	build: {
		outDir: "../dist",
		emptyOutDir: true,
	},
	plugins: [
		// Publish the design library (and, in the future, more) into dist/lib/<name>/,
		// plus a dist/manifest.json mapping each library to its exports.import files.
		// The libraries are built first by Turbo (dependsOn: ["^build"]); this only copies.
		publishLib({ libraries: ["@endjinn/design"] }),
	],
});
