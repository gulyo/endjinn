import type { ModuleInputType } from "@endjinn/kit-module-essential";

/**
 * `type` used when the payload sets none, like the HTML default.
 */
export const INPUT_DEFAULT_TYPE: ModuleInputType = "text";

/**
 * Types whose value is a `boolean` (`checked`) instead of a string or a number.
 */
export const INPUT_TYPES_BOOLEAN: readonly ModuleInputType[] = ["checkbox"];

/**
 * Types whose value is a `number`.
 */
export const INPUT_TYPES_NUMERIC: readonly ModuleInputType[] = ["number", "range"];
