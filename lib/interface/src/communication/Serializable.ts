/**
 * Sending data around requires serialization.
 * This interface ensures a class can be serialized and combined with a Provider a clone could be built.
 */
export interface Serializable<TDto extends object> {
	serialize(): TDto;

	toString(): string;
}
