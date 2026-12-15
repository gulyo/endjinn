/**
 * Vite `css.modules` options shared by every project: readable, stable class names (`class__hash`; the hash covers the file path, so names stay unique).
 */
export const CSS_MODULES_OPTIONS = {
	generateScopedName: "[local]__[hash:base64:5]",
};
