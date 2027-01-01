import type { ZodRawShape } from "zod";
import { EngineTool } from "./EngineTool";
import { StructureUri } from "./StructureUri";

/**
 * `list_engines`: the Engines connected to the proxy, with the state of their sessions.
 */
export class ListEnginesTool extends EngineTool<object> {
	readonly #uri = new StructureUri();
	protected readonly description =
		"Lists the EnDjinn Engines connected to the proxy: id, whether Commands can be pushed right away (connected), " +
		"unread and dropped Messages, whether a structure is cached, and the time of the last Message.";
	protected readonly input: ZodRawShape = {};
	protected readonly name = "list_engines";

	protected run(): Promise<unknown> {
		return Promise.resolve(
			this.registry.list().map((session) => ({
				engineId: session.engineId,
				connected: session.outbox.connected,
				unreadMessages: session.messages.size,
				droppedMessages: session.messages.dropped,
				structure: session.structure.value ? this.#uri.create(session.engineId) : null,
				lastSeen: new Date(session.lastSeen).toISOString(),
			})),
		);
	}
}
