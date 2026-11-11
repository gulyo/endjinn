import js from "@eslint/js";
import tseslint from "typescript-eslint";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import prettier from "eslint-plugin-prettier";
import prettierOptions from "@endjinn/prettier";
import perfectionist from "eslint-plugin-perfectionist";


/**
 * Shared base ESLint configuration for the Endjinn monorepo.
 *
 * - strict, type-checked TypeScript (mirrors the strictness of `@endjinn/typescript`)
 * - Prettier runs as a lint rule (`prettier/prettier`) with the shared
 *   `@endjinn/prettier` config, so lint and format stay synchronized
 * - `eslint-config-prettier` turns off every rule that would conflict with it
 * - house rule: TypeScript files stay under 200 lines of code, excluding
 *   imports and comments
 */
export default [
	{
		name: "endjinn/ignores",
		ignores: ["**/node_modules/**", "**/dist/**", "**/build/**", "**/coverage/**", "**/.turbo/**"],
	},

	js.configs.recommended,

	...tseslint.configs.strictTypeChecked,

	{
		name: "endjinn/parser-options",
		files: ["**/*.ts", "**/*.tsx", "**/*.mts", "**/*.cts"],
		languageOptions: {
			parserOptions: {
				// Type-checked rules; run ESLint from the project root so
				// typescript-eslint finds that project's tsconfig.json.
				projectService: { allowDefaultProject: [] },
			},
		},
	},

	{
		name: "endjinn/prettier",
		plugins: { prettier },
		rules: {
			// Run Prettier with the shared options as explicit arguments, so a
			// project-local .prettierrc can never override them. (Explicit
			// options take precedence over resolved config; parser inference
			// for .html/.md/… still resolves normally.)
			"prettier/prettier": ["error", { ...prettierOptions }],
		},
	},

	{
		name: "endjinn/project-specific-rules",
		files: ["**/*.ts", "**/*.tsx", "**/*.mts", "**/*.cts"],
		plugins: {},
		rules: {
			"max-lines": ["error", { max: 200, skipBlankLines: true, skipComments: true }],
			"@typescript-eslint/naming-convention": [
				"error",

				{
					selector: "memberLike",
					modifiers: ["public"],
					format: ["camelCase"],
					leadingUnderscore: "allow",
				},
				{
					selector: "memberLike",
					modifiers: ["protected"],
					format: ["camelCase"],
					leadingUnderscore: "allow",
				},
				{
					selector: "memberLike",
					modifiers: ["private"],
					format: ["camelCase"],
					leadingUnderscore: "allow",
				},
				{
					selector: "memberLike",
					modifiers: ["#private"],
					format: ["camelCase"],
					leadingUnderscore: "allow",
				},

				{
					selector: "memberLike",
					modifiers: ["static"],
					format: ["UPPER_CASE"],
					leadingUnderscore: "allow",
				},

				{
					selector: "typeLike",
					format: ["PascalCase"],
				},

				{
					// PascalCase keeps type-paired constructs (e.g. `UserDtoSchema` for `UserDto`) aligned.
					selector: ["function", "parameter"],
					filter: {
						regex: "Schema$",
						match: true,
					},
					format: ["camelCase", "PascalCase"],
					leadingUnderscore: "allow",
				},

				{
					selector: ["function", "parameter"],
					format: ["camelCase"],
					leadingUnderscore: "allow",
				},

				{
					selector: ["variable"],
					filter: {
						regex: "Schema$",
						match: true,
					},
					format: ["PascalCase"],
					leadingUnderscore: "allow",
				},

				{
					selector: ["variable"],
					format: ["camelCase", "UPPER_CASE"],
					leadingUnderscore: "allow",
				},
			],
			"@typescript-eslint/no-unused-vars": [
				"error",
				{
					argsIgnorePattern: "^_",
					varsIgnorePattern: "^_",
					caughtErrorsIgnorePattern: "^_",
				},
			],
			"@typescript-eslint/prefer-literal-enum-member": "off",
		},
	},
	{
		name: "@endjinn/perfectionist",
		plugins: {
			perfectionist,
		},
		rules: {
			"perfectionist/sort-classes": [
				"error",
				{
					type: "alphabetical",
					order: "asc",
					groups: [
						"static-property",
						"property",
						"constructor",
						"method",
						"private-method",
					],
				},
			],
			"perfectionist/sort-exports": [
				"error",
				{
					type: "alphabetical",
					order: "asc",
				},
			],
			"perfectionist/sort-named-exports": [
				"error",
				{
					type: "alphabetical",
					order: "asc",
				},
			],
			"perfectionist/sort-modules": [
				"error",
				{
					type: "alphabetical",
					order: "asc",
				},
			],
			"perfectionist/sort-interfaces": [
				"error",
				{
					type: "alphabetical",
					order: "asc",
				},
			],
		},
	},

	// Must come last: turns off rules that conflict with Prettier.
	eslintConfigPrettier,
];
