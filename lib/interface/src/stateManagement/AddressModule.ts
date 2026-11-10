import type { AddressBucket } from "./AddressBucket";

/**
 * Address object to get a Module from a Bucket
 */
export interface AddressModule extends AddressBucket {
	moduleName: string;
}
