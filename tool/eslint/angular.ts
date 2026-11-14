import base from "@endjinn/eslint/base";
import tseslint from "typescript-eslint";
import angular from "@angular-eslint/eslint-plugin";
import angularTemplate from "@angular-eslint/eslint-plugin-template";
import angularTemplateParser from "@angular-eslint/template-parser";
import prettierOptions from "@endjinn/prettier";

/** A flat-plugin-shaped rule export (`rules: Record<string, Rule>`). */
type PluginRules = {
	rules: Record<string, { meta?: { docs?: { recommended?: string } } }>;
};

const recommendedRules = (plugin: PluginRules): string[] =>
	Object.entries(plugin.rules)
		.filter(([, rule]) => rule.meta?.docs?.recommended === "recommended")
		.map(([name]) => name);

const angularRules = Object.fromEntries(recommendedRules(angular).map((name) => [`@angular-eslint/${name}`, "error"]));
const templateRules = Object.fromEntries(
	recommendedRules(angularTemplate).map((name) => [`@angular-eslint/template/${name}`, "error"]),
);

// TypeScript rules must not run on Angular templates (neither the .html files
// nor the inline templates that the processor extracts into virtual files):
// they expect an @typescript-eslint parse result with type information.
const tseslintRules: Record<string, unknown> =
	(tseslint.plugin as { rules?: Record<string, unknown> } | undefined)?.rules ?? {};
const offOnTemplates = Object.fromEntries(
	Object.keys(tseslintRules).map((name) => [`@typescript-eslint/${name}`, "off"]),
);

/**
 * Browser apps using Angular (built with the Angular CLI), mirroring
 * `@endjinn/typescript/angular.json`.
 *
 * - Angular TypeScript rules for `*.ts` files (DI, lifecycle, standalone, …)
 * - Angular template rules for `*.html` files and for inline templates
 *   (extracted from `template: \`…\`` in components)
 * - `class-methods-use-this` is relaxed because Angular services,
 *   directives and components use plain method members heavily
 */
export default [
	...base,
	{
		name: "endjinn/angular",
		files: ["**/*.ts", "**/*.tsx"],
		plugins: { "@angular-eslint": angular, "@angular-eslint/template": angularTemplate },
		processor: "@angular-eslint/template/extract-inline-html",
		rules: {
			...angularRules,
			"@typescript-eslint/class-methods-use-this": "off",
		},
	},
	{
		name: "endjinn/angular-templates",
		files: ["**/*.html"],
		plugins: { "@angular-eslint": angular, "@angular-eslint/template": angularTemplate },
		languageOptions: {
			parser: angularTemplateParser,
		},
		rules: {
			...offOnTemplates,
			// eslint-plugin-prettier otherwise formats .html with its babel
			// parser: hand it Prettier's native Angular template parser.
			"prettier/prettier": ["error", { ...prettierOptions, parser: "angular" }],
			...templateRules,
		},
	},
	{
		name: "endjinn/angular-dom-text",
		files: ["**/*.ts", "**/*.tsx"],
		rules: {
			"conventions/prefer-dom-node-text-content": "error",
		},
	},
];
