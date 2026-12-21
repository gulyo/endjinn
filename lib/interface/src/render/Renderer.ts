import type { RendererDto } from "./RendererDto";
import type { Alias } from "../structure";
import type { Watcher } from "../engine";
import type { Renderable } from "./Renderable";

/**
 * A Renderer displays the `data` of Renderables and handles user interactions.
 *
 * The principles of Renderers are:
 *  - Renderers hold no logic other than formatting data or rendering optimization
 *  - Renderers should be as stateless as possible - data should be stored in the state
 *  - Renderers trigger no actions directly, they use the functions provided by Modules and Blocks
 */
export interface Renderer<TAlias extends Alias = Alias> extends Watcher<TAlias> {
	readonly dto: RendererDto<TAlias>;
	/**
	 * Additional action injected in the observer of Renderers
	 */
	onRendererUpdate(args: { renderable: Renderable; alias: TAlias }): void;

	/**
	 * Passable function that triggers a re-render
	 */
	readonly render: () => unknown;
}
