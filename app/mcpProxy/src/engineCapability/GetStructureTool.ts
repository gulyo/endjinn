import { CommandType } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { z, type ZodRawShape } from "zod";
import { EngineTool } from "./EngineTool";
import { WAIT_DEFAULT_MS, WAIT_LIMIT_MS } from "./engineCapability.constant";

interface GetStructureArgs {
	engineId: string;
	refresh?: boolean;
	waitMs?: number;
}

/**
 * `get_structure`: the cached structure of an Engine. When none is cached (or `refresh` is set) it sends a
 * `REQUEST_STRUCTURE` Command and waits for the answer.
 */
export class GetStructureTool extends EngineTool<GetStructureArgs> {
	protected readonly description =
		"Returns the structure of an EnDjinn Engine: its Renderable (Module / Block), Renderer and Trigger trees as " +
		"flat, parent-first lists without Module content. Served from the proxy's cache; when nothing is cached or " +
		"refresh is true, the Engine is asked for it (REQUEST_STRUCTURE) and the tool waits up to waitMs.";
	protected readonly input: ZodRawShape = {
		engineId: z.string().describe("Id of the Engine (list_engines)."),
		refresh: z.boolean().optional().describe("Ask the Engine for a fresh structure even if one is cached."),
		waitMs: z.number().int().min(0).max(WAIT_LIMIT_MS).optional().describe("How long to wait for the Engine."),
	};
	protected readonly name = "get_structure";

	protected async run({ engineId, refresh, waitMs }: GetStructureArgs): Promise<unknown> {
		const session = this.registry.get(engineId);
		if (session.structure.value && !refresh) {
			return session.structure.value;
		}
		const previous = session.structure.value;
		session.outbox.send([{ ...commandHeader(), type: CommandType.REQUEST_STRUCTURE }]);
		const structure = await session.structure.next(previous, waitMs ?? WAIT_DEFAULT_MS);
		if (!structure) {
			throw new Error(
				"The Engine did not answer in time. It receives the request with the response to its next Message " +
					"unless it uses a streaming Courier.",
			);
		}
		return structure;
	}
}
