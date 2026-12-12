import type { EngineDto } from "./EngineDto";
import type { Providable } from "../injection";
import type { Renderable, Renderer } from "../render";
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

	/**
	 * Adds a Renderer instance to the Manager (renderers)
	 * @param renderer
	 */
	addRenderer(renderer: Renderer): void;
	readonly dto: EngineDto;

	/**
	 * Returns a Renderable by path
	 * @param path
	 */
	getRenderable(path: PathTree): Renderable | undefined;

	/**
	 * Returns a Renderer by path
	 * @param path
	 */
	getRenderer(path: PathTree): Renderer | undefined;

	/**
	 * Renderable trees
	 */
	readonly renderables: Manager<Renderable>;

	/**
	 * Renderer trees
	 */
	readonly renderers: Manager<Renderer>;
}
