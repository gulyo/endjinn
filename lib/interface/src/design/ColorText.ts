import { PREFIX } from "./prefix";

/**
 * Colors used for text and foregrounds.
 *
 * This project prefers hsla function parameters as color variables.
 * Example for variable definition and usage:
 * ```css
 * 	--edj-color-sample: 200, 100%, 50%, 1;
 * 	color: hsla(var(--edj-color-sample));
 * ```
 */
export enum ColorText {
	PRIMARY = `--${PREFIX}-color-text-primary`,
	SECONDARY = `--${PREFIX}-color-text-secondary`,
	HIGHLIGHT = `--${PREFIX}-color-text-highlight`,
	COMMENT = `--${PREFIX}-color-text-comment`,
	SUCCESS = `--${PREFIX}-color-text-success`,
	INFO = `--${PREFIX}-color-text-info`,
	WARNING = `--${PREFIX}-color-text-warning`,
	ERROR = `--${PREFIX}-color-text-error`,
}
