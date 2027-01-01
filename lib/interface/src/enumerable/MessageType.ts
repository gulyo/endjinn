/**
 * Type of the Message sent to a logic
 */
export enum MessageType {
	/**
	 * The Engine was created and set up on the client. (Life cycle start)
	 */
	SYSTEM_INIT = "systemInit",
	/**
	 * The Engine was rebuilt from a snapshot on the client. (Life cycle start, sent instead of `SYSTEM_INIT`)
	 */
	SYSTEM_RESTORED = "systemRestored",
	/**
	 * The client Engine is being disposed. (Life cycle end)
	 */
	SYSTEM_SHUTDOWN = "systemShutdown",
	/**
	 * React pattern - the state has changed
	 */
	DATA = "data",
	/**
	 * The Engine could not do what a Command asked for. The Message names the reason (`MessageSystemWarningType`) and
	 * carries a reason specific payload.
	 */
	SYSTEM_WARNING = "systemWarning",
	/**
	 * Carries the structure of the Engine (`Engine.structure()`: the Renderable, Renderer and Trigger forests without
	 * payloads). Sent on a `REQUEST_STRUCTURE` Command, or by the structure Interceptor of a Courier when the structure
	 * changed since that Courier last sent it. Never attached to other Messages.
	 */
	SYSTEM_STRUCTURE = "systemStructure",
}
