import { CSS_VARIABLE_PREFIX } from "./cssVariablePrefix";

export enum Length {
	X1 = `--${CSS_VARIABLE_PREFIX}-length-x1`,
	X2 = `--${CSS_VARIABLE_PREFIX}-length-x2`,
	X4 = `--${CSS_VARIABLE_PREFIX}-length-x4`,
	X8 = `--${CSS_VARIABLE_PREFIX}-length-x8`,
	X16 = `--${CSS_VARIABLE_PREFIX}-length-x16`,
	X32 = `--${CSS_VARIABLE_PREFIX}-length-x32`,
	X64 = `--${CSS_VARIABLE_PREFIX}-length-x64`,
	X128 = `--${CSS_VARIABLE_PREFIX}-length-x128`,
	X256 = `--${CSS_VARIABLE_PREFIX}-length-x256`,
	X384 = `--${CSS_VARIABLE_PREFIX}-length-x384`,
	X512 = `--${CSS_VARIABLE_PREFIX}-length-x512`,
	X768 = `--${CSS_VARIABLE_PREFIX}-length-x768`,
	/**
	 * The themed border-radius.
	 *
	 * Derived — themes resolve it from one of the length tokens above, e.g.
	 * `var(--edj-length-x8)`.
	 */
	BORDER_RADIUS = `--${CSS_VARIABLE_PREFIX}-border-radius`,
}
