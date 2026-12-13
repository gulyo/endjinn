/**
 * @endjinn/kit-renderer-essential-react — essential React `Renderer` implementations for the Endjinn ecosystem.
 *
 * Other projects import the kit from here:
 *
 * ```ts
 * import { /* kit *\/ } from "@endjinn/kit-renderer-essential-react";
 * ```
 *
 * Unlike the other kits this one is a React project: `react` and `react-dom` are peer dependencies,
 * provided by the consuming app (like the other libraries, the kit is downloaded at runtime and
 * must not bundle its own React copy).
 *
 * Conventions:
 *
 * - ESM output + `.d.ts` in `dist/` — the JS is bundled with Vite, the declarations are emitted by the
 *   repo's TypeScript 7;
 * - npm-publishable: workspace dependencies and the React peers are kept external by the Vite config;
 * - `ProvidableLibrary` contract (`@endjinn/interface`): the kit exposes `registerProvidableConstructors`
 *   so the loader can register the kit's implementations into a set of Providers.
 *
 * NOTE: no implementations are provided yet.
 */

import type { ProvidableLibrary } from "@endjinn/interface";
import { registerProvidableConstructors } from "./registerProvidableConstructors";
import type { LibraryArgs } from "./interface/LibraryArgs";

export * from "./enumerable";
export * from "./error";
export * from "./interface";
export * from "./registerProvidableConstructors";
export * from "./renderer";

const library: ProvidableLibrary<LibraryArgs> = {
	registerProvidableConstructors,
};

export default library;
