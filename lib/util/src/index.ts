/**
 * @endjinn/util — shared utility helpers for the Endjinn ecosystem.
 *
 * Other projects import the utilities from here:
 *
 * ```ts
 * import { /* utilities *\/ } from "@endjinn/util";
 * ```
 *
 * Conventions:
 *
 * - dual Node.js / browser compatibility (`@endjinn/typescript/library`,
 *   `lib: ["es2022", "dom"]` — no Node globals, no browser-only assumptions
 *   where avoidable);
 * - shared types come from `@endjinn/interface`;
 * - ESM output + `.d.ts` in `dist/` — the JS is bundled with Vite, the
 *   declarations are emitted by the repo's TypeScript 7.
 */

export * from "./constant";
export * from "./enumerable";
export * from "./tool";
