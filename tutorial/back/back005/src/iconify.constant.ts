/**
 * Icon search endpoint of the Iconify API (https://iconify.design/docs/api/search.html), usable without an API key.
 */
export const ICONIFY_SEARCH_URL = "https://api.iconify.design/search";

/**
 * Base of the url an icon is served at as SVG: `<base>/<icon set>/<name>.svg`.
 */
export const ICONIFY_SVG_URL = "https://api.iconify.design";

/**
 * Size of a served icon (the `height` parameter: Iconify sets the `width` and `height` of the SVG, icons are square).
 */
export const ICONIFY_ICON_SIZE = "8rem";

/**
 * Color of a served icon (the `color` parameter), the primary text color of the dark theme (`hsl(222, 30%, 92%)`, see
 * `themeDarkDto`), hardcoded for now so the icons are visible on the dark theme.
 */
export const ICONIFY_ICON_COLOR = "#e4e8f1";

/**
 * Separator of the icon set and the name in the icon ids the search returns (`mdi:cat`).
 */
export const ICONIFY_ID_SEPARATOR = ":";
