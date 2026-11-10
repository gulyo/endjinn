import { CSS_VARIABLE_PREFIX } from "./cssVariablePrefix";

/**
 * Css variables for font definitions.
 *
 * The project preference is having full font variants defined.
 *
 * `font: [font-style] [font-variant] [font-weight] [font-stretch] [font-size]/[line-height] [font-family];`
 *
 * Example of variable and usage:
 * ```css
 * --edj-font-default: normal normal 400 1rem/1.5 system-ui, sans-serif;
 * font: var(--edj-font-default);
 * ```
 */
export enum Font {
	DEFAULT = `--${CSS_VARIABLE_PREFIX}-font-default`,
	HEADER = `--${CSS_VARIABLE_PREFIX}-font-header`,
	TITLE = `--${CSS_VARIABLE_PREFIX}-font-title`,
	SUBTITLE = `--${CSS_VARIABLE_PREFIX}-font-subtitle`,
	NOTE = `--${CSS_VARIABLE_PREFIX}-font-subtitle`,
}
