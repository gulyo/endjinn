import type { CommandDto } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { z, type ZodRawShape } from "zod";
import { EngineTool } from "./EngineTool";

interface SendCommandsArgs {
	commands: Record<string, unknown>[];
	engineId: string;
}

/**
 * `send_commands`: hands Commands to an Engine. Missing `pUid` / `timestamp` are filled in, so clients only write the
 * Command-specific properties.
 */
export class SendCommandsTool extends EngineTool<SendCommandsArgs> {
	protected readonly description =
		"Sends Commands to an EnDjinn Engine (e.g. CREATE_MODULE, CREATE_RENDERER, UPDATE_RENDERABLE, DELETE_RENDERABLE). " +
		"Each Command needs its type and type-specific properties; pUid and timestamp are added when missing. " +
		"delivery 'streamed': the Engine got them at once; 'queued': they travel with the response to its next Message.";
	protected readonly input: ZodRawShape = {
		engineId: z.string().describe("Id of the Engine (list_engines)."),
		commands: z
			.array(z.looseObject({ type: z.string().describe("The CommandType, e.g. createModule.") }))
			.min(1)
			.describe("The Commands, in execution order."),
	};
	protected readonly name = "send_commands";

	protected run({ commands, engineId }: SendCommandsArgs): Promise<unknown> {
		const session = this.registry.get(engineId);
		const complete = commands.map((command) => ({ ...commandHeader(), ...command }) as unknown as CommandDto);
		return Promise.resolve({ count: complete.length, delivery: session.outbox.send(complete) });
	}
}
