import type { DataTransferObject } from "../communication";
import type { CssVariable } from "./CssVariable";
import type { CssVariableNumeric } from "./CssVariableNumeric";

export interface ThemeDto extends DataTransferObject {
	/**
	 * Full set of CSS variables and string values.
	 */
	readonly css: { readonly [key in CssVariable]: string };

	/**
	 * Numeric values of CSS variables having numeric representation.
	 *
	 * This container exposes certain CSS variable values that might come useful in TypeScript calculations.
	 *
	 * E.g.: Durations.
	 */
	readonly numeric: { readonly [key in CssVariableNumeric]: number };
}
