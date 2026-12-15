/**
 * Project layout of a browser app: sources live in `src` (the Vite root); static files and the build output sit
 * next to it.
 */
export const APP_ROOT = "src";
export const APP_BASE = "./";
export const APP_PUBLIC_DIR = "../resource";
export const APP_OUT_DIR = "../dist";

/**
 * Export condition that resolves workspace libraries to their TypeScript source (the one `@endjinn/typescript` uses
 * for `tsc`).
 */
export const SOURCE_CONDITION = "@endjinn/source";
