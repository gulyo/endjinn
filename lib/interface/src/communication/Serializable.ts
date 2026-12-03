import type { DataTransferObject } from "./DataTransferObject";

/**
 * Sending data around requires serialization.
 * This interface ensures a class can be serialized and combined with a Provider a clone could be built.
 */
export interface Serializable {
	/**
	 * Creates a serializable object, that can be used for data transfer.
	 */
	serialize(): DataTransferObject;

	/**
	 * Creates a string representation of the serializable DTO.
	 */
	toString(): string;
}
