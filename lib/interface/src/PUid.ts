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
