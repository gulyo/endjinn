import type { Primitive } from "@endjinn/interface";
import type { ModuleInputType } from "@endjinn/kit-module-essential";
import { INPUT_TYPES_BOOLEAN, INPUT_TYPES_NUMERIC } from "./input.constant";

/**
 * Converts the state of an `input` element into the JSON serializable value stored in the Module: `checked` for
 * checkboxes, a finite number or `null` (empty / invalid) for numeric types, the plain string otherwise.
 * @param element
 * @param type
 */
export const readInputValue = (element: HTMLInputElement, type: ModuleInputType): Primitive => {
	if (INPUT_TYPES_BOOLEAN.includes(type)) {
		return element.checked;
	}
	if (INPUT_TYPES_NUMERIC.includes(type)) {
		return Number.isFinite(element.valueAsNumber) ? element.valueAsNumber : null;
	}
	return element.value;
};
