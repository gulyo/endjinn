import { z, type ZodRawShape } from "zod";
import { EngineTool } from "./EngineTool";
import {
	NEXT_MESSAGES_DEFAULT_MAX,
	NEXT_MESSAGES_LIMIT,
	WAIT_DEFAULT_MS,
	WAIT_LIMIT_MS,
} from "./engineCapability.constant";

interface NextMessagesArgs {
	engineId: string;
	max?: number;
	waitMs?: number;
}

/**
 * `next_messages`: removes and returns the oldest unread Messages of an Engine, waiting for one when none is queued.
 */
export class NextMessagesTool extends EngineTool<NextMessagesArgs> {
	protected readonly description =
		"Returns (and removes) the oldest unread Messages an EnDjinn Engine sent, e.g. DATA or SYSTEM_WARNING. When " +
		"none is queued it waits up to waitMs for the next one. Structure Messages are not listed: use get_structure.";
	protected readonly input: ZodRawShape = {
		engineId: z.string().describe("Id of the Engine (list_engines)."),
		max: z.number().int().min(1).max(NEXT_MESSAGES_LIMIT).optional().describe("Most Messages to return."),
		waitMs: z.number().int().min(0).max(WAIT_LIMIT_MS).optional().describe("How long to wait for a Message."),
	};
	protected readonly name = "next_messages";

	protected async run({ engineId, max, waitMs }: NextMessagesArgs): Promise<unknown> {
		const session = this.registry.get(engineId);
		return session.messages.take(max ?? NEXT_MESSAGES_DEFAULT_MAX, waitMs ?? WAIT_DEFAULT_MS);
	}
}
