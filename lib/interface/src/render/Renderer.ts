import type { RendererDto } from "./RendererDto";
import type { TreeNode } from "../structure";
import type { LifeCycleDto, Source } from "../communication";

/**
 * A Renderer displays the `data` of Renderables and handles user interactions.
 *
 * The principles of Renderers are:
 *  - Renderers hold no logic other than formatting data or rendering optimization
 *  - Renderers should be as stateless as possible - data should be stored in the state
 *  - Renderers trigger no actions directly, they use the functions provided by Modules and Blocks
 */
export interface Renderer extends TreeNode, Source<LifeCycleDto> {
	readonly dto: RendererDto;

	/**
	 * Passable function that triggers a re-render
	 */
	readonly render: () => unknown;
}
