# tool — shared tooling

The packages in this folder are the monorepo's **single source of truth** for code style and build tooling. Every
other project extends these presets — there is no project-level `.prettierrc*`, `eslintrc*`, or tsconfig preset
instead of them; projects only add project-specific overrides next to the shared config.

Rules for working in `tool` packages: [`AGENTS.md`](./AGENTS.md).

## Members

| Package                                                         | Purpose                                                                                                                                                                        |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`@endjinn/barrel-guard`](./barrel-guard)                       | MCP server (stdio) that checks and fixes barrel (`index.ts`) usage and the one-export-per-file rule; registered in the root `.mcp.json`.                                       |
| [`@endjinn/eslint`](./eslint)                                   | Shared ESLint flat configs (`base`, `library`, `node`, `react`, `angular`) — TypeScript presets that also run Prettier as a lint rule.                                         |
| [`@endjinn/prettier`](./prettier)                               | Shared Prettier configuration, as a TypeScript file that Prettier ≥ 3.6 loads natively.                                                                                        |
| [`@endjinn/stylelint`](./stylelint)                             | Shared Stylelint configuration (design-system CSS rules) plus the shared `vite-plugin-stylelint` options.                                                                      |
| [`@endjinn/typescript`](./typescript)                           | Shared strict tsconfig presets (`base`, `library`, `node`, `vite`, `react`, `angular`) written for TypeScript 7.                                                               |
| [`@endjinn/vite-config`](./vite-config)                         | Shared Vite configuration presets (`defineLibraryConfig`, `defineAppReactConfig`) — library externals, CSS modules, stylelint plugin.                                          |
| [`@endjinn/vite-plugin-json-schema`](./vite-plugin-json-schema) | Vite plugin (raw TS) that generates JSON schemas from TypeScript files during `vite build`.                                                                                    |
| [`@endjinn/vite-plugin-publish-lib`](./vite-plugin-publish-lib) | Vite plugin (raw TS) that publishes workspace libraries (copied `dist/`) and bundles their peer deps into single browser ESM files, with a `manifest.json` + `importmap.json`. |
