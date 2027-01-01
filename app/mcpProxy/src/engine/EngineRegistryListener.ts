import type { PUid } from "@endjinn/interface";

/**
 * Observer of the Engine sessions, e.g. to send MCP notifications.
 */
export interface EngineRegistryListener {
	/**
	 * An Engine session appeared or ended.
	 */
	onSessionsChanged(): void;

	/**
	 * A new structure arrived from the Engine.
	 */
	onStructure(engineId: PUid): void;
}
