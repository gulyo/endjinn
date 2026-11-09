import type { Length } from "./Length";
import type { ColorBG } from "./ColorBG";
import type { ColorText } from "./ColorText";
import type { Font } from "./Font";
import type { Duration } from "./Duration";
import type { Layer } from "./Layer";

/**
 * A union of all CSS variables supported / required by this design system.
 */
export type CssVariable = ColorBG | ColorText | Duration | Layer | Font | Length;
