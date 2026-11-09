import type { PUid } from "../injection";

/**
 * Standard DTO object with common metadata.
 */
export interface DataTransferObject {
	/**
	 * Universal unique identifier of the instance.
	 * An empty `pUid` means new PUid should be generated.
	 */
	readonly pUid?: PUid;
}
