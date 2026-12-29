import type { MessageFrame } from "./MessageFrame";
import { MessageType } from "../../enumerable";

/**
 * Message sent on a client shutting down
 */
export interface MessageSystemShutdownDto extends MessageFrame {
	type: MessageType.SYSTEM_SHUTDOWN;
}
