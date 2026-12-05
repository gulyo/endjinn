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
		// Publish the workspace libraries into dist/lib/<name>/, bundle their npm peer
		// dependencies into single browser ESM files into dist/peer/<name>@<version>.js,
		// and write dist/manifest.json + dist/importmap.json. The libraries are built first
		// by Turbo (dependsOn: ["^build"]); this copies the libs and bundles the peers.
		publishLib({
			libraries: ["@endjinn/design", "@endjinn/communication-rxjs", "@endjinn/state-redux", "@endjinn/engine"],
		}),
	],
});
