import { defineAppReactConfig } from "@endjinn/vite-config";
import publishLib from "@endjinn/vite-plugin-publish-lib";
import { defineConfig } from "vite";

export default defineConfig(
	defineAppReactConfig({
		plugins: [
			// Publish the workspace libraries into dist/lib/<name>_<id>/ (a per-build cache-busting id), bundle their npm peer
			// dependencies into single browser ESM files into dist/peer/<name>@<version>.js,
			// and write dist/manifest.json + dist/importmap.json. The libraries are built first
			// by Turbo (dependsOn: ["^build"]); this copies the libs and bundles the peers.
			publishLib({
				// React is shipped like the libraries: bundled once into dist/peer/ and loaded at runtime through the importmap.
				// Every subpath the app (or the JSX transform) imports needs its own entry, otherwise it is inlined into the app bundle.
				peers: ["react", "react/jsx-runtime", "react-dom", "react-dom/client"],
				libraries: [
					"@endjinn/design",
					"@endjinn/communication-rxjs",
					"@endjinn/courier-network",
					"@endjinn/state-redux",
					"@endjinn/engine",
					"@endjinn/devtools",
					"@endjinn/kit-module-essential",
					"@endjinn/kit-block-essential",
					"@endjinn/kit-renderer-essential-react",
					"@endjinn/kit-trigger-essential",
					"@tutorial/step001",
					"@tutorial/step002",
					"@tutorial/step003",
					"@tutorial/step004",
					"@tutorial/step005",
				],
			}),
		],
	}),
);
