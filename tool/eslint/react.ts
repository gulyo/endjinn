import base from "@endjinn/eslint/base";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { REACT_NAMING_CONVENTION_OPTIONS } from "./reactNamingConvention.constant";

/**
 * Browser apps using React (built with Vite), mirroring
 * `@endjinn/typescript/react.json`.
 *
 * Vite itself does not need any extra ESLint configuration — the Node.js
 * side of a Vite project (e.g. `vite.config.ts`) lints with
 * `@endjinn/eslint/node`.
 */
export default [
	...base,

	...[react.configs.flat["recommended"], react.configs.flat["jsx-runtime"]],

	reactHooks.configs.flat.recommended,

	{
		/*
		 * eslint-plugin-react@7 cannot auto-detect the version under ESLint 10 (its detection calls the removed
		 * `context.getFilename`), and the rules run on every linted file, so the version is pinned for all files.
		 * Keep it in sync with the `react` catalog entry in `pnpm-workspace.yaml`.
		 */
		name: "endjinn/react-version",
		settings: { react: { version: "19" } },
	},

	{
		name: "endjinn/react",
		files: ["**/*.jsx", "**/*.tsx"],
		languageOptions: {
			globals: globals.browser,
		},
		rules: {
			"react/prop-types": "off",
		},
	},

	{
		name: "endjinn/react-naming",
		files: ["**/*.jsx", "**/*.tsx"],
		rules: {
			"@typescript-eslint/naming-convention": ["error", ...REACT_NAMING_CONVENTION_OPTIONS],
		},
	},

	{
		name: "endjinn/react-refresh",
		files: ["**/*.jsx", "**/*.tsx"],
		plugins: { "react-refresh": reactRefresh },
		rules: {
			"react-refresh/only-export-components": ["warn", { allowConstantExport: true, allowCompoundComponents: true }],
		},
	},

	{
		name: "endjinn/react-dom-text",
		files: ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"],
		rules: {
			"conventions/prefer-dom-node-text-content": "error",
		},
	},
];
