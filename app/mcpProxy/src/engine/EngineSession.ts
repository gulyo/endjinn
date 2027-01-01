import { type MessageDto, MessageType, type PUid } from "@endjinn/interface";
import { CommandOutbox } from "./CommandOutbox";
import { MessageQueue } from "./MessageQueue";
import { StructureSlot } from "./StructureSlot";

/**
 * Everything the proxy knows about one Engine, identified by the `engineId` of its Messages: the unread Messages, the
 * latest structure and the way back for Commands.
 *
 * `SYSTEM_STRUCTURE` Messages only update the structure, they are not queued: clients read the structure separately.
 */
export class EngineSession {
	#lastSeen = Date.now();
	public readonly engineId: PUid;
	public readonly messages = new MessageQueue();
	public readonly outbox = new CommandOutbox();
	public readonly structure = new StructureSlot();

	public constructor(engineId: PUid) {
		this.engineId = engineId;
	}

	public dispose(): void {
		this.outbox.dispose();
		this.messages.dispose();
	}

	/**
	 * Time of the last Message (ms since epoch).
	 */
	public get lastSeen(): number {
		return this.#lastSeen;
	}

	public receive(message: MessageDto): void {
		this.#lastSeen = Date.now();
		if (message.type === MessageType.SYSTEM_STRUCTURE) {
			this.structure.set(message.structure);
			return;
		}
		this.messages.push(message);
	}
}
