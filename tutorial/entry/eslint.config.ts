import Base from "@endjinn/eslint/react";

/**
 * `vite.config.ts` imports `@endjinn/vite-plugin-publish-lib`; that plugin ships raw `.ts` whose
 * internal `./publish.ts` import needs `allowImportingTsExtensions`. To keep that flag OUT of
 * `tsconfig.json` (the app's main config), `vite.config.ts` is type-checked by
 * `tsconfig.publish.json` instead (see `check-types`). The shared ESLint project service only
 * finds files in `tsconfig.json`, so `vite.config.ts` goes into the default project instead —
 * whose compiler options come from `tsconfig.publish.json`.
 *
 * The export keeps `Base`'s portable type (via `as typeof Base`); re-inferring the union would
 * reference `@eslint/core` types that are not importable from this package.
 */
export default [
	...Base,
	{
		languageOptions: {
			parserOptions: {
				projectService: {
					allowDefaultProject: ["vite.config.ts"],
					defaultProject: "tsconfig.publish.json",
				},
			},
		},
	},
] as typeof Base;
