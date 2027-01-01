import { type MessageDto, MessageType, type PUid } from "@endjinn/interface";
import { DEFAULT_RENDERER_WEIGHT, generatePUid } from "@endjinn/util";

/**
 * A Message of the Engine `engineId`; `SYSTEM_INIT` unless `extra` says otherwise (e.g. a `SYSTEM_STRUCTURE` with its
 * `structure`).
 */
export const createMessage = (engineId: string, extra: Partial<MessageDto> = {}): MessageDto =>
	({
		type: MessageType.SYSTEM_INIT,
		header: {
			counter: 0,
			defaultWeight: DEFAULT_RENDERER_WEIGHT,
			engineId: engineId as PUid,
			pUid: generatePUid(),
			timestamp: Date.now(),
		},
		...extra,
	}) as MessageDto;
