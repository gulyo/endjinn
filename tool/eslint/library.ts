import base from "@endjinn/eslint/base";
import globals from "globals";

/**
 * Pure TypeScript libraries usable from both Node.js and browser apps,
 * mirroring `@endjinn/typescript/library.json` (`lib: ["es2022", "dom"]`).
 *
 * Browser/DOM globals are available; Node globals (`process`, …) are not —
 * a dual-environment library must not silently depend on Node APIs.
 */
export default [
	...base,
	{
		name: "endjinn/library",
		files: ["**/*.ts", "**/*.tsx", "**/*.mts", "**/*.cts"],
		languageOptions: {
			globals: globals.browser,
		},
		rules: {
			"no-console": "warn",
		},
	},
];
