/**
 * Side of the square canvas (the SVG `viewBox`) of a generated tile.
 */
export const SVG_TILE_SIZE = 200;

/**
 * Displayed size (`width` and `height` of the SVG root) of a tile. Relative unit: inside an image the `rem` is the
 * font size of the SVG document itself (the browser default, 16px), not of the page.
 */
export const SVG_TILE_DISPLAY_SIZE = "8rem";

/**
 * Number of decorative shapes on a tile.
 */
export const SVG_TILE_SHAPE_COUNT = 4;

/**
 * Longest topic text shown on a tile; longer ones are cut and end with an ellipsis.
 */
export const SVG_TILE_TEXT_MAX_LENGTH = 14;

/**
 * Media type prefix of an SVG data url.
 */
export const SVG_DATA_URL_PREFIX = "data:image/svg+xml;charset=utf-8,";

/**
 * Hue range of HSL colors (degrees), and the saturation / lightness of the gradient and the shapes (percent).
 */
export const SVG_TILE_HUE_RANGE = 360;
export const SVG_TILE_SATURATION = 65;
export const SVG_TILE_LIGHTNESS_DARK = 35;
export const SVG_TILE_LIGHTNESS_LIGHT = 65;

/**
 * Shapes: the radius is `MIN + random * SPAN` of the canvas; the hue of the second gradient stop is shifted by a third of
 * the hue range; every shape's hue drifts by up to `HUE_DRIFT` of it; the font size is a fraction of the canvas.
 */
export const SVG_TILE_RADIUS_MIN = 0.15;
export const SVG_TILE_RADIUS_SPAN = 0.3;
export const SVG_TILE_GRADIENT_HUE_SHIFT = 1 / 3;
export const SVG_TILE_HUE_DRIFT = 0.25;
export const SVG_TILE_FONT_SIZE = 1 / 8;

/**
 * Characters that must be escaped in the text of an SVG (XML).
 */
export const XML_ESCAPES: ReadonlyMap<string, string> = new Map([
	["&", "&amp;"],
	["<", "&lt;"],
	[">", "&gt;"],
	['"', "&quot;"],
	["'", "&apos;"],
]);
