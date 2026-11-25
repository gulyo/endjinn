import type { DataTransferObject } from "../communication";
import type { AddressProvider } from "../injection";

/**
 * Data Transfer Object for Processors
 */
export interface ProcessorDto extends DataTransferObject {
	/**
	 * The address of the Processor in the Provider
	 */
	address: AddressProvider;
	/**
	 * An optional weight for sorting Processors.
	 * This makes it possible to insert Processors anywhere in the line of Processors.
	 * The default value is 0.
	 */
	weight?: number;
}
