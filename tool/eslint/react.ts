import base from "@endjinn/eslint/base";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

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

	...[react.configs.flat.recommended, react.configs.flat["jsx-runtime"]],

	reactHooks.configs.flat.recommended,

	{
		name: "endjinn/react",
		files: ["**/*.jsx", "**/*.tsx"],
		languageOptions: {
			globals: globals.browser,
		},
		settings: { react: { version: "detect" } },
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
