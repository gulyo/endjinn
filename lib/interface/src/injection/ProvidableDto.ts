import type { DataTransferObject } from "../communication";
import type { AddressProvider } from "./AddressProvider";

/**
 * Data Transfer Object for Providable
 */
export interface ProvidableDto extends DataTransferObject, AddressProvider {}
