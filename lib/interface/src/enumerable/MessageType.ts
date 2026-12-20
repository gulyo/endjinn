/**
 * Type of the Message sent to a logic
 */
export enum MessageType {
	/**
	 * The Engine was created and set up on the client. (Life cycle start)
	 */
	SYSTEM_INIT = "systemInit",
	/**
	 * The client Engine is being disposed. (Life cycle end)
	 */
	SYSTEM_SHUTDOWN = "systemShutdown",
	/**
	 * React pattern - the state has changed
	 */
	DATA = "data",
}
