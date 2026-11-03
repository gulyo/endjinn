import type { PUid } from "./PUid";
import type { DataTransferObject } from "../communication";
import type { ProviderAddress } from "./ProviderAddress";

/**
 * Data Transfer Object for Providable
 */
export interface ProvidableDto extends DataTransferObject, ProviderAddress {
	/**
	 * Optional PUid.
	 * Unset PUid presumes a random PUid will be generated.
	 */
	pUid?: PUid;
}
