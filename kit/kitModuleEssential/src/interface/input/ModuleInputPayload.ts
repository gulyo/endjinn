import type { ModuleInputType } from "./ModuleInputType";
import type { ModulePrimitivePayload } from "../primitive";

/**
 * State of an input field: the `primitive` of the `ModulePrimitive` payload is the value of the input, `label` is its
 * optional label. Every other property is optional and mirrors the attribute of the HTML `input` element with the same
 * name; the Renderer fills the gaps with defaults.
 *
 * The value is always JSON serializable: `checkbox` holds a `boolean`, `number` and `range` hold a `number` (`null`
 * while the field is empty or invalid), every other type holds a `string`.
 */
export interface ModuleInputPayload extends ModulePrimitivePayload {
	/**
	 * The `autocomplete` attribute, e.g. `"email"`, `"off"`
	 */
	autoComplete?: string;
	/**
	 * Flag that disables the input
	 */
	disabled?: boolean;
	/**
	 * Virtual keyboard hint
	 */
	inputMode?: "decimal" | "email" | "none" | "numeric" | "search" | "tel" | "text" | "url";
	/**
	 * Maximum value (number, or a date / time string for the date-like types)
	 */
	max?: number | string;
	/**
	 * Maximum length of a text value
	 */
	maxLength?: number;
	/**
	 * Minimum value (number, or a date / time string for the date-like types)
	 */
	min?: number | string;
	/**
	 * Minimum length of a text value
	 */
	minLength?: number;
	/**
	 * The `name` attribute
	 */
	name?: string;
	/**
	 * Validation regular expression of text values
	 */
	pattern?: string;
	/**
	 * Hint displayed while the field is empty
	 */
	placeholder?: string;
	/**
	 * Flag that makes the input read-only (it is still focusable and submitted)
	 */
	readOnly?: boolean;
	/**
	 * Flag that marks the input as mandatory
	 */
	required?: boolean;
	/**
	 * Width of a text input in characters
	 */
	size?: number;
	/**
	 * Granularity of `number`, `range` and date-like values; `"any"` disables the step validation
	 */
	step?: number | "any";
	/**
	 * Advisory title (tooltip)
	 */
	title?: string;
	/**
	 * The `type` attribute; the Renderer defaults to `"text"`
	 */
	type?: ModuleInputType;
}
