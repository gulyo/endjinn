import type { PUid } from "@endjinn/interface";

/**
 * Makes a readable, fixed PUid out of a string (the brand is a type-level only).
 */
export const toPUid = (value: string): PUid => value as PUid;
