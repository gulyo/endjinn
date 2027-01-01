import { type McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { EngineSessionRegistry } from "../engine";
import { MIME_TYPE_JSON, STRUCTURE_URI_TEMPLATE } from "./engineCapability.constant";
import { StructureUri } from "./StructureUri";

/**
 * The structure of every Engine with a cached structure, as the resource `endjinn://engine/{engineId}/structure`.
 * Clients may subscribe to it: the Engine provider notifies them when a new structure arrives.
 */
export class StructureResource {
	readonly #registry: EngineSessionRegistry;
	readonly #uri = new StructureUri();

	public constructor(registry: EngineSessionRegistry) {
		this.#registry = registry;
	}

	public register(server: McpServer): void {
		const template = new ResourceTemplate(STRUCTURE_URI_TEMPLATE, {
			list: () => ({
				resources: this.#registry
					.list()
					.filter((session) => session.structure.value)
					.map((session) => ({
						uri: this.#uri.create(session.engineId),
						name: `Engine ${session.engineId} structure`,
						mimeType: MIME_TYPE_JSON,
					})),
			}),
		});
		server.registerResource(
			"engine-structure",
			template,
			{ description: "Structure of a connected EnDjinn Engine (no Module content).", mimeType: MIME_TYPE_JSON },
			(uri, variables) => {
				const engineId = decodeURIComponent(String(variables["engineId"]));
				const structure = this.#registry.get(engineId).structure.value ?? null;
				return { contents: [{ uri: uri.href, mimeType: MIME_TYPE_JSON, text: JSON.stringify(structure) }] };
			},
		);
	}
}
