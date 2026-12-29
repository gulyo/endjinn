/**
 * The reason of a `MessageType.SYSTEM_WARNING` Message.
 */
export enum MessageSystemWarningType {
	/**
	 * A Command addressed an instance by a path that does not lead to a valid target. The payload is the path.
	 */
	INVALID_PATH = "invalidPath",
}
