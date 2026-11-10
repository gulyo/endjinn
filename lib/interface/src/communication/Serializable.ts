import type { DataTransferObject } from "./DataTransferObject";
import { type DTO_TYPE } from "../branding";

/**
 * Sending data around requires serialization.
 * This interface ensures a class can be serialized and combined with a Provider a clone could be built.
 */
export interface Serializable {
	/**
	 * The exact type / interface of the DataTransferObject used for serialization.
	 * Associates the DTO type with the Serializable.
	 * This makes usage of generics simpler for example.
	 */
	readonly [DTO_TYPE]: DataTransferObject;

	/**
	 * Creates a serializable object, that can be used for data transfer.
	 */
	serialize(): DataTransferObject;

	/**
	 * Creates a string representation of the serializable DTO.
	 */
	toString(): string;
}
