import type { MessageFrame } from "./MessageFrame";
import { MessageType } from "../../enumerable";

/**
 * Message sent on a client Engine rebuilt from a snapshot, instead of `SYSTEM_INIT`: the logic gets to know that the
 * Modules, Renderers and Triggers were restored, not created from scratch.
 */
export interface MessageSystemRestoredDto extends MessageFrame {
	type: MessageType.SYSTEM_RESTORED;
}
