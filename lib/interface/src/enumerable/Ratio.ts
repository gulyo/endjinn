import { CSS_VARIABLE_PREFIX } from "./cssVariablePrefix";

/**
 * Unitless ratios for dividing space.
 *
 * `GOLDEN` is the default ratio whenever a space has to be divided in two unequal parts (e.g. two columns):
 * `grid-template-columns: var(--edj-ratio-golden) 1;` makes the first part the wider (with `fr` units:
 * `calc(var(--edj-ratio-golden) * 1fr) 1fr`).
 */
export enum Ratio {
	GOLDEN = `--${CSS_VARIABLE_PREFIX}-ratio-golden`,
}
