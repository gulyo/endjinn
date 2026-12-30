import { type MessageDto, MessageType } from "@endjinn/interface";
import { DEFAULT_RENDERER_WEIGHT, generatePUid } from "@endjinn/util";
import { toPUid } from "./toPUid";

/**
 * A minimal valid Message (`SYSTEM_INIT`) for transmission tests.
 */
export const createTestMessage = (engineId = toPUid("test-engine")): MessageDto => ({
	type: MessageType.SYSTEM_INIT,
	header: {
		counter: 0,
		defaultWeight: DEFAULT_RENDERER_WEIGHT,
		engineId,
		pUid: generatePUid(),
		timestamp: Date.now(),
	},
});
