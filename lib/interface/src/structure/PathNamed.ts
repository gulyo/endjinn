import { z } from "zod";

/**
 * Path of a Named instance in a hierarchy.
 *
 * Last element of the Path is the name of the instance, thus it is mandatory.
 */
export type PathNamed = [...string[], string];

/**
 * Checks the declared structure of a {@link PathNamed}: a non-empty list of string segments.
 * @param v - value to check
 */
const isPathNamed = (v: unknown): v is PathNamed =>
	Array.isArray(v) && v.length > 0 && v.every((item) => typeof item === "string");

/**
 * Zod schema for {@link PathNamed}.
 *
 * Zod's native non-empty tuple constructs infer `[string, ...string[]]`, which is not mutually
 * assignable to the declared `[...string[], string]` form; a typed schema keeps the inferred type
 * exactly while enforcing the declared structure at runtime.
 */
export const PathNamedSchema = z.custom<PathNamed>(isPathNamed);
