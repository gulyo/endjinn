import type { PUid } from "../PUid";

/**
 * Standard DTO object with common metadata.
 */
export type DataTransferObject = {
	/**
	 * Universal unique identifier of the instance.
	 * An empty `pUid` means new PUid should be generated.
	 */
	pUid?: PUid;
};
