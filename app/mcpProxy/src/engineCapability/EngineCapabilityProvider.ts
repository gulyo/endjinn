import type { PUid } from "@endjinn/interface";
import type { EngineSessionRegistry } from "../engine";
import type { CapabilityContext, CapabilityProvider } from "../mcp";
import { GetStructureTool } from "./GetStructureTool";
import { ListEnginesTool } from "./ListEnginesTool";
import { NextMessagesTool } from "./NextMessagesTool";
import { SendCommandsTool } from "./SendCommandsTool";
import { StructureResource } from "./StructureResource";
import { StructureUri } from "./StructureUri";

/**
 * The capabilities serving the connected Engines: the tools `list_engines`, `get_structure`, `next_messages`,
 * `send_commands` and the structure resource. While a session lives, it sends `resources/list_changed` when Engines come
 * and go, and `resources/updated` for subscribed structures.
 */
export class EngineCapabilityProvider implements CapabilityProvider {
	readonly #registry: EngineSessionRegistry;
	readonly #uri = new StructureUri();

	public constructor(registry: EngineSessionRegistry) {
		this.#registry = registry;
	}

	public register({ server, subscriptions }: CapabilityContext): Disposable {
		[
			new ListEnginesTool(this.#registry),
			new GetStructureTool(this.#registry),
			new NextMessagesTool(this.#registry),
			new SendCommandsTool(this.#registry),
		].forEach((tool) => {
			tool.register(server);
		});
		new StructureResource(this.#registry).register(server);
		const unsubscribe = this.#registry.subscribe({
			onSessionsChanged: () => {
				if (server.isConnected()) {
					server.sendResourceListChanged();
				}
			},
			onStructure: (engineId: PUid) => {
				void subscriptions.notifyUpdated(this.#uri.create(engineId));
			},
		});
		return { [Symbol.dispose]: unsubscribe };
	}
}
