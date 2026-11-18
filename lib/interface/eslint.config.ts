import Library from "@endjinn/eslint/library";

/**
 * `vite.config.ts` imports `@endjinn/vite-plugin-json-schema`; that plugin ships raw `.ts` whose
 * internal `./generate.ts` import needs `allowImportingTsExtensions`. To keep that flag OUT of
 * `tsconfig.json` (the library's main config), `vite.config.ts` is type-checked by
 * `tsconfig.schema.json` instead (see `check-types`). The shared ESLint project service only
 * finds files in `tsconfig.json`, so `vite.config.ts` goes into the default project instead —
 * whose compiler options come from `tsconfig.schema.json`. (Must be set for the whole project:
 * the project service is created once per run, from the settings applied to the first file.)
 *
 * The export keeps `Library`'s portable type (via `as typeof Library`); re-inferring the union
 * would reference `@eslint/core` types that are not importable from this package.
 */
export default [
	...Library,
	{
		languageOptions: {
			parserOptions: {
				projectService: {
					allowDefaultProject: ["vite.config.ts"],
					defaultProject: "tsconfig.schema.json",
				},
			},
		},
	},
] as typeof Library;
