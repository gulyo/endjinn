import type { MessageFrame } from "./MessageFrame";
import { MessageType } from "../../enumerable";
import type { EngineSnapshotDto } from "../../engine";

/**
 * Message carrying the structure of the Engine: the Renderable, Renderer and Trigger forests as flat, parent-first
 * lists, without payloads (Module content).
 *
 * The structure is a dedicated Message, never attached to other Messages: it is sent when a `REQUEST_STRUCTURE` Command
 * asks for it, or by a Courier's structure Interceptor when the structure changed since that Courier last sent it.
 */
export interface MessageSystemStructureDto extends MessageFrame {
	/**
	 * The structure snapshot (`Engine.structure()`).
	 */
	structure: EngineSnapshotDto;
	type: MessageType.SYSTEM_STRUCTURE;
}
