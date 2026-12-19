/**
 * Events a Source (e.g. a Module) emits about its own lifecycle.
 */
export enum LifeCycleEventType {
	/** The observable data changed. */
	UPDATED = "updated",
	/**
	 * Emitted at the very beginning of `[Symbol.dispose]`, before anything is torn down. Subscribers (e.g. Renderers
	 * bound to a Module) are expected to dispose themselves on it.
	 */
	DISPOSING = "disposing",
}
