import { CSS_VARIABLE_PREFIX } from "./cssVariablePrefix";

/**
 * Colors used for backgrounds.
 *
 * This project prefers hsla function parameters as color variables.
 * Example for variable definition and usage:
 * ```css
 * 	--edj-color-sample: 200, 100%, 50%;
 * 	color: hsla(var(--edj-color-sample), 1);
 * 	color: hsl(var(--edj-color-sample));
 * ```
 */
export enum ColorBackground {
	PRIMARY = `--${CSS_VARIABLE_PREFIX}-color-bg-primary`,
	SECONDARY = `--${CSS_VARIABLE_PREFIX}-color-bg-secondary`,
	HIGHLIGHT = `--${CSS_VARIABLE_PREFIX}-color-bg-highlight`,
	SUCCESS = `--${CSS_VARIABLE_PREFIX}-color-bg-success`,
	INFO = `--${CSS_VARIABLE_PREFIX}-color-bg-info`,
	WARNING = `--${CSS_VARIABLE_PREFIX}-color-bg-warning`,
	ERROR = `--${CSS_VARIABLE_PREFIX}-color-bg-error`,
}
