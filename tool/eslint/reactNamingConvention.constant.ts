import { NAMING_CONVENTION_OPTIONS } from "./namingConvention.constant";

/**
 * The shared naming convention with one change for React files: functions may also be PascalCase, because
 * function components are named like types. Parameters stay camelCase.
 */
export const REACT_NAMING_CONVENTION_OPTIONS: Record<string, unknown>[] = NAMING_CONVENTION_OPTIONS.flatMap((option) => {
	const isPlainFunctionSelector =
		Array.isArray(option["selector"]) &&
		option["selector"].join() === "function,parameter" &&
		option["filter"] === undefined;
	if (!isPlainFunctionSelector) {
		return [option];
	}
	return [
		{ selector: "function", format: ["camelCase", "PascalCase"], leadingUnderscore: "allow" },
		{ selector: "parameter", format: ["camelCase"], leadingUnderscore: "allow" },
	];
});
