import type { MessageEnvelope } from "@endjinn/courier-network";
import type { CommandDto } from "@endjinn/interface";
import { toPUid } from "./toPUid";

/**
 * A `MessageEnvelope` carrying the given Commands.
 */
export const createTestEnvelope = (commands: CommandDto[] = []): MessageEnvelope => ({
	commands,
	counter: 0,
	pUid: toPUid("envelope"),
	timestamp: 0,
});
