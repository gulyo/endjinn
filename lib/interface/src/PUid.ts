import { z } from "zod";

declare const P_UID_BRAND: unique symbol;

/**
 * Project-level Unique Identifier
 *
 * @description
 * A PUid is a string guaranteed to be:
 * - a string - for wide usability
 * - unique through the project - the projects must be able to register and access any Providable instance.
 *
 * @hint
 * No strict syntax check is enforced, but UUID V4 format is recommended.
 */
export type PUid = string & {
	readonly [P_UID_BRAND]: true;
};

/**
 * Zod schema for {@link PUid}.
 *
 * A `PUid` is a branded string; the brand is a TypeScript-level concern, so the schema
 * validates the one declared runtime guarantee (that it is a string) while the branded
 * type is preserved in the inferred output type.
 */
export const PUidSchema = z.custom<PUid>((v) => typeof v === "string");
