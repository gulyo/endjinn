import type { Primitive } from "@endjinn/interface";
import type { RendererInputSnapshot } from "./RendererInputSnapshot";

/**
 * Props of the input Renderer component - the snapshot holds the payload of a `ModuleInput` (value, label and the
 * optional `input` attributes) under the `input` alias.
 */
export interface RendererInputProps extends RendererInputSnapshot {
	/** Writes the new value into the `primitive` of the input Module. */
	changeValue?: (primitive: Primitive) => void;
}
