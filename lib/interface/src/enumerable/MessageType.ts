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
}
