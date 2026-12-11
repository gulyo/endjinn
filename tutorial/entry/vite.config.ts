import { defineConfig } from "vite";
import publishLib from "@endjinn/vite-plugin-publish-lib";

export default defineConfig(({ command }) => ({
	root: "src",
	base: "./",
	publicDir: "../resource",
	// In dev, resolve the workspace libraries to their TypeScript source via the `@endjinn/source`
	// export condition (the same condition `@endjinn/typescript` uses for tsc), so error traces and
	// the debugger show readable, unminified code. Production builds keep the built `dist` bundles,
	// which stay external and are served through the importmap written by `publishLib`.
	resolve: command === "serve" ? { conditions: ["@endjinn/source"] } : undefined,
	build: {
		outDir: "../dist",
		emptyOutDir: true,
	},
	plugins: [
		// Publish the workspace libraries into dist/lib/<name>_<id>/ (a per-build cache-busting id), bundle their npm peer
		// dependencies into single browser ESM files into dist/peer/<name>@<version>.js,
		// and write dist/manifest.json + dist/importmap.json. The libraries are built first
		// by Turbo (dependsOn: ["^build"]); this copies the libs and bundles the peers.
		publishLib({
			libraries: [
				"@endjinn/design",
				"@endjinn/communication-rxjs",
				"@endjinn/state-redux",
				"@endjinn/engine",
				"@endjinn/kit-module-essential",
				"@endjinn/kit-block-essential",
			],
		}),
	],
}));
