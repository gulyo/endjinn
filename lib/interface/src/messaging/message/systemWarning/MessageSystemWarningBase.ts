import type { MessageFrame } from "../MessageFrame";
import type { CommandFrame } from "../../../control";
import { MessageSystemWarningType, MessageType } from "../../../enumerable";
import type { PUid } from "../../../PUid";

/**
 * Common structure of the `SYSTEM_WARNING` Messages: the reason is the `warning`, the content depends on it.
 */
export interface MessageSystemWarningBase<TPayload = unknown> extends MessageFrame {
	/**
	 * `pUid` of the Command that caused the warning
	 */
	commandPUid: PUid;
	/**
	 * `type` of the Command that caused the warning
	 */
	commandType: CommandFrame["type"];
	/**
	 * Reason specific content
	 */
	payload: TPayload;
	type: MessageType.SYSTEM_WARNING;
	/**
	 * Reason of the warning
	 */
	warning: MessageSystemWarningType;
}
