import type { DataTransferObject } from "../communication";
import type { CssVariable } from "./CssVariable";
import type { CssVariableNumeric } from "./CssVariableNumeric";

/**
 * A full set of CssVariables with values.
 */
export interface ThemeDto extends DataTransferObject {
	/**
	 * Set of CSS variables and string values.
	 */
	css: Record<CssVariable, string>;
	/**
	 * Numeric values of CSS variables having numeric representation.
	 *
	 * This container exposes certain CSS variable values that might come useful in TypeScript calculations.
	 *
	 * E.g.: Durations.
	 */
	numeric: Record<CssVariableNumeric, number>;
}
