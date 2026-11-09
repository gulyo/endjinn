import { PREFIX } from "./prefix";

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
	DEFAULT = `--${PREFIX}-font-default`,
	HEADER = `--${PREFIX}-font-header`,
	TITLE = `--${PREFIX}-font-title`,
	SUBTITLE = `--${PREFIX}-font-subtitle`,
	NOTE = `--${PREFIX}-font-subtitle`,
}
