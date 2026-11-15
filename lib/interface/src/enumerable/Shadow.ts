import { CSS_VARIABLE_PREFIX } from "./cssVariablePrefix";

/**
 * Elevation shadows (the CSS `box-shadow` values).
 *
 * Two deliberate, distinguished roles: `SUBTLE` for elements at rest and
 * `PROMINENT` for lifted, focused or hovered elements.
 *
 * Values reference the theme's ink color with transparency, so they keep the
 * theme's own hue: `box-shadow: var(--edj-shadow-prominent);`
 */
export enum Shadow {
	SUBTLE = `--${CSS_VARIABLE_PREFIX}-shadow-subtle`,
	PROMINENT = `--${CSS_VARIABLE_PREFIX}-shadow-prominent`,
}
