import type { MessageFrame } from "./MessageFrame";
import { MessageType } from "../../enumerable";

/**
 * Message sent on a client becoming ready for operation
 */
export interface MessageSystemInitDto extends MessageFrame {
	type: MessageType.SYSTEM_INIT;
}
