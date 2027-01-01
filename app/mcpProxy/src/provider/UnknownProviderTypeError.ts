/**
 * The configuration names a provider type no registered factory handles.
 */
export class UnknownProviderTypeError extends Error {
	public constructor(type: string, known: readonly string[]) {
		super(`Unknown capability provider type "${type}". Registered types: ${known.join(", ") || "none"}.`);
		this.name = "UnknownProviderTypeError";
	}
}
