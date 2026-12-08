import type { EngineDto } from "./EngineDto";
import type { Providable } from "../injection";
import type { Renderable } from "../render";
import type { Manager } from "../structure";

/**
 * Main orchestrator of the app
 */
export interface Engine extends Providable {
	/**
	 * Adds a Renderable instance to the Manager (renderables)
	 * @param renderable
	 */
	addRenderable(renderable: Renderable): void;

	readonly dto: EngineDto;

	/**
	 * Renderable trees
	 */
	readonly renderables: Manager<Renderable>;
}
