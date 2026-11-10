import type { PUid } from "./PUid";
import type { DataTransferObject } from "../communication";
import type { AddressProvider } from "./AddressProvider";

/**
 * Data Transfer Object for Providable
 */
export interface ProvidableDto extends DataTransferObject, AddressProvider {
	/**
	 * Optional PUid.
	 * Unset PUid presumes a random PUid will be generated.
	 */
	pUid?: PUid;
}
