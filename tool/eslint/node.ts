import base from "@endjinn/eslint/base";
import globals from "globals";

/**
 * Node.js runtime projects (Node latest LTS), mirroring
 * `@endjinn/typescript/node.json`.
 *
 * `process`, `Buffer`, `require`, … are available globals.
 */
export default [
	...base,
	{
		name: "endjinn/node",
		files: ["**/*.ts", "**/*.tsx", "**/*.mts", "**/*.cts"],
		languageOptions: {
			globals: globals.node,
		},
	},
];
