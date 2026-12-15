import type { Config } from "stylelint";

/**
 * Stylelint resolves `extends` / `plugins` names from the consuming project, where these packages are not installed;
 * resolving them here pins them to this package's own dependencies.
 * @param name
 */
const resolveFromPreset = (name: string): string => decodeURIComponent(new URL(import.meta.resolve(name)).pathname);

/**
 * Shared Stylelint configuration of the EnDjinn monorepo.
 *
 * Formatting is left to Prettier; this preset only enforces the design-system rules documented in the README.
 */
const config: Config = {
	ignoreFiles: ["**/dist/**"],
	extends: [resolveFromPreset("stylelint-config-standard")],
	plugins: [resolveFromPreset("stylelint-declaration-strict-value")],
	rules: {
		"selector-class-pattern": null,
		"selector-pseudo-class-no-unknown": [true, { ignorePseudoClasses: ["global", "local"] }],
		"property-no-unknown": [true, { ignoreProperties: ["composes"] }],
		"custom-property-pattern": null,
		"custom-property-empty-line-before": null,
		"value-keyword-case": null,
		"color-function-alias-notation": null,
		"alpha-value-notation": null,
		"import-notation": null,
		"declaration-property-unit-disallowed-list": {
			"/.*/": ["px"],
		},
		"scale-unlimited/declaration-strict-value": [
			["/color$/", "z-index", "font", "font-family", "font-size"],
			{
				ignoreValues: ["transparent", "currentColor", "inherit", "initial", "unset", "none", "auto", "0"],
				disableFix: true,
			},
		],
	},
};

export default config;
