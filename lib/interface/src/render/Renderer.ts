import type { RendererDto } from "./RendererDto";
import type { Alias, TreeNode } from "../structure";
import type { LifeCycleDto, Source } from "../communication";
import type { Renderable } from "./Renderable";

/**
 * A Renderer displays the `data` of Renderables and handles user interactions.
 *
 * The principles of Renderers are:
 *  - Renderers hold no logic other than formatting data or rendering optimization
 *  - Renderers should be as stateless as possible - data should be stored in the state
 *  - Renderers trigger no actions directly, they use the functions provided by Modules and Blocks
 */
export interface Renderer extends TreeNode, Source<LifeCycleDto> {
	/**
	 * Alias based map of Renderables associated with the Renderer
	 */
	readonly aliasMap: { [alias: Alias]: Renderable };
	readonly dto: RendererDto;

	/**
	 * Additional action injected in the observer of Renderers
	 */
	readonly onRendererUpdate: (args: { renderable: Renderable; alias: Alias }) => void;

	/**
	 * Passable function that triggers a re-render
	 */
	readonly render: () => unknown;
}
