import type { EngineDto } from "./EngineDto";
import type { Providable } from "../injection";
import type { Renderable } from "../render";
import type { Manager, PathTree } from "../structure";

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
	 * Returns a Renderable by path
	 * @param path
	 */
	getRenderable(path: PathTree): Renderable | undefined;

	/**
	 * Renderable trees
	 */
	readonly renderables: Manager<Renderable>;
}
