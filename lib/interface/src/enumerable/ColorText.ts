import { CSS_VARIABLE_PREFIX } from "./cssVariablePrefix";

/**
 * Colors used for text and foregrounds.
 *
 * This project prefers hsla function parameters as color variables.
 * Example for variable definition and usage:
 * ```css
 * 	--edj-color-sample: 200, 100%, 50%;
 * 	color: hsla(var(--edj-color-sample), 1);
 * 	color: hsl(var(--edj-color-sample));
 * ```
 */
export enum ColorText {
	PRIMARY = `--${CSS_VARIABLE_PREFIX}-color-text-primary`,
	SECONDARY = `--${CSS_VARIABLE_PREFIX}-color-text-secondary`,
	HIGHLIGHT = `--${CSS_VARIABLE_PREFIX}-color-text-highlight`,
	COMMENT = `--${CSS_VARIABLE_PREFIX}-color-text-comment`,
	SUCCESS = `--${CSS_VARIABLE_PREFIX}-color-text-success`,
	INFO = `--${CSS_VARIABLE_PREFIX}-color-text-info`,
	WARNING = `--${CSS_VARIABLE_PREFIX}-color-text-warning`,
	ERROR = `--${CSS_VARIABLE_PREFIX}-color-text-error`,
}
