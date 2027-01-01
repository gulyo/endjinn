import type { DataTransferObject } from "./DataTransferObject";

/**
 * Sending data around requires serialization.
 * This interface ensures a class can be serialized and combined with a Provider a clone could be built.
 */
export interface Serializable {
	/**
	 * Creates a serializable object with the payload, that can be used for data transfer and restoring.
	 * Flat: it describes this instance only, never its children.
	 */
	serialize(): DataTransferObject;

	/**
	 * Creates a serializable object of the structure only: the same as `serialize()` but without the payload.
	 * Flat: it describes this instance only, never its children.
	 */
	structure(): DataTransferObject;

	/**
	 * Creates a string representation of the serializable DTO.
	 */
	toString(): string;
}
