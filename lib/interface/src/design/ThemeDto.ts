import { z } from "zod";
import { ColorBG, ColorText, Duration, Font, Layer, Length } from "../enumerable";
import { DataTransferObjectSchema } from "../communication";

/**
 * Allowed CSS variable names (all members of the design system's CSS variable enums).
 */
const CssVariableValuesSchema = z.enum([
	...Object.values(ColorBG),
	...Object.values(ColorText),
	...Object.values(Duration),
	...Object.values(Font),
	...Object.values(Layer),
	...Object.values(Length),
]);

/**
 * Allowed CSS variable names having a numeric representation.
 */
const CssVariableNumericValuesSchema = z.enum(Object.values(Duration));

/**
 * A full set of CssVariables with values.
 */
export const ThemeDtoSchema = DataTransferObjectSchema.extend({
	/**
	 * Full set of CSS variables and string values.
	 */
	css: z.record(CssVariableValuesSchema, z.string()),
	/**
	 * Numeric values of CSS variables having numeric representation.
	 *
	 * This container exposes certain CSS variable values that might come useful in TypeScript calculations.
	 *
	 * E.g.: Durations.
	 */
	numeric: z.record(CssVariableNumericValuesSchema, z.number()),
});

export type ThemeDto = z.infer<typeof ThemeDtoSchema>;
