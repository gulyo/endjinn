/**
 * This interface guarantees a container hold only functions.
 */
export interface FunctionContainer {
	[key: string | number | symbol]: (...args: never[]) => unknown;
}
