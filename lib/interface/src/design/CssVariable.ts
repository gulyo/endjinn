import { ColorBG, ColorText, Duration, Font, Layer, Length } from "../enumerable";

/**
 * A union of all CSS variables supported / required by this design system.
 */
export type CssVariable = ColorBG | ColorText | Duration | Layer | Font | Length;
