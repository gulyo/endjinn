import type { RendererLayoutDualArea } from "./RendererLayoutDualArea";

/**
 * Name of the wider Area of the Layout.
 */
export const LAYOUT_DUAL_AREA_PRIMARY = "primary" satisfies RendererLayoutDualArea;

/**
 * Name of the narrower Area of the Layout.
 */
export const LAYOUT_DUAL_AREA_SECONDARY = "secondary" satisfies RendererLayoutDualArea;

/**
 * Every Area of the Layout, in display order (left to right).
 */
export const LAYOUT_DUAL_AREAS: readonly RendererLayoutDualArea[] = [
	LAYOUT_DUAL_AREA_PRIMARY,
	LAYOUT_DUAL_AREA_SECONDARY,
];
