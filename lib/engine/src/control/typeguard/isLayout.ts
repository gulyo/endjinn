import type { Layout } from "@endjinn/interface";

/**
 * Type guard for Layouts: Renderers (or any other value) that implement the `Layout` interface.
 * @param value
 */
export const isLayout = (value: unknown): value is Layout => {
	return (
		typeof value === "object" &&
		value !== null &&
		"areas" in value &&
		"assignRendererToArea" in value &&
		typeof value.assignRendererToArea === "function"
	);
};
