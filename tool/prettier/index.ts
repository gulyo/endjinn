import type { Config } from "prettier";

/**
 * Shared Prettier configuration for the EnDjinn monorepo.
 *
 * @see https://prettier.io/docs/en/options
 */
const config: Config = {
	// Line width
	printWidth: 120,

	// Strings: double quotes (the default, set explicitly)
	singleQuote: false,
	quoteProps: "as-needed",
	jsxSingleQuote: false,

	// Indentation: tabs, 2-wide
	useTabs: true,
	tabWidth: 2,

	// Newlines (Prettier always inserts a final newline)
	endOfLine: "lf",

	// Trailing commas (the default, set explicitly)
	trailingComma: "all",

	// Arrow function arguments
	arrowParens: "always",
};

export default config;
