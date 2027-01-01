/**
 * No Engine session exists for the requested Engine id.
 */
export class UnknownEngineError extends Error {
	public constructor(engineId: string) {
		super(`No Engine "${engineId}" is connected to the proxy. Use list_engines to see the connected Engines.`);
		this.name = "UnknownEngineError";
	}
}
