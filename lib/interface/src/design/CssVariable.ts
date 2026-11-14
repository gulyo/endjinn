import { ColorBg, ColorText, Duration, Font, Layer, Length } from "../enumerable";

/**
 * A union of all CSS variables supported / required by this design system.
 */
export type CssVariable = ColorBg | ColorText | Duration | Layer | Font | Length;
