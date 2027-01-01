/**
 * A factory for the same provider type is already registered.
 */
export class DuplicateProviderTypeError extends Error {
	public constructor(type: string) {
		super(`A capability provider factory of type "${type}" is already registered.`);
		this.name = "DuplicateProviderTypeError";
	}
}
