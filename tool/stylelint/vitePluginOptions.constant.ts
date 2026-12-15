/**
 * Options for `vite-plugin-stylelint` shared by every project.
 *
 * The IDE is the single place where style warnings are read, so the plugin stays silent during development and does
 * not emit warnings; only Stylelint errors stop `vite build`.
 *
 * `include` / `exclude` are resolved against the Vite root, which is the project folder in libraries but `src` in
 * `tutorial/entry`, so they must not hard-code a `src/` prefix.
 */
export const VITE_PLUGIN_STYLELINT_OPTIONS = {
	include: ["**/*.css"],
	exclude: ["**/node_modules/**", "**/dist/**"],
	dev: false,
	build: true,
	lintOnStart: true,
	emitWarning: false,
	emitError: true,
	customOverlay: false,
};
