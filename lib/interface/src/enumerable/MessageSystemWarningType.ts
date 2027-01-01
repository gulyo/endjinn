/**
 * The reason of a `MessageType.SYSTEM_WARNING` Message.
 */
export enum MessageSystemWarningType {
	/**
	 * A Command addressed an instance by a path that does not lead to a valid target. The payload is the path.
	 */
	INVALID_PATH = "invalidPath",
	/**
	 * A Command addressed an instance by an alias that does not lead to a valid target, or created one under an alias
	 * that is already taken. The payload is the alias.
	 */
	INVALID_ALIAS = "invalidAlias",
	/**
	 * A Command addressed instances by a Provider address (`key` / `domain`) that matches none of them. The payload is
	 * the address.
	 */
	INVALID_ADDRESS = "invalidAddress",
}
