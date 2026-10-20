/**
 * @endjinn/interface — shared TypeScript interfaces for the Endjinn monorepo.
 *
 * Other projects import their types from here so the definitions stay in a
 * single place:
 *
 * ```ts
 * import type { /* your types *\/ } from "@endjinn/interface";
 * ```
 *
 * Conventions:
 *
 * - dual Node.js / browser compatibility (`@endjinn/typescript/library`,
 *   `lib: ["es2022", "dom"]` — no Node globals, no browser-only assumptions
 *   where avoidable);
 * - ESM + `.d.ts` output in `dist/`, built with the repo's TypeScript 7.
 */

export {};
