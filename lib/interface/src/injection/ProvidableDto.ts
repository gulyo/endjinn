import type { PUid } from "./PUid";

/**
 * Data Transfer Object for Providable
 */
export interface ProvidableDto {
	/**
	 * Optional PUid.
	 * Unset PUid presumes a random PUid will be generated.
	 */
	pUid?: PUid;
}
