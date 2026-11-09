import { PREFIX } from "./prefix";

/**
 * Colors used for backgrounds.
 *
 * This project prefers hsla function parameters as color variables.
 * Example for variable definition and usage:
 * ```css
 * 	--edj-color-sample: 200, 100%, 50%, 1;
 * 	color: hsla(var(--edj-color-sample));
 * ```
 */
export enum ColorBG {
	PRIMARY = `--${PREFIX}-color-bg-primary`,
	SECONDARY = `--${PREFIX}-color-bg-secondary`,
	HIGHLIGHT = `--${PREFIX}-color-bg-highlight`,
	SUCCESS = `--${PREFIX}-color-bg-success`,
	INFO = `--${PREFIX}-color-bg-info`,
	WARNING = `--${PREFIX}-color-bg-warning`,
	ERROR = `--${PREFIX}-color-bg-error`,
}
