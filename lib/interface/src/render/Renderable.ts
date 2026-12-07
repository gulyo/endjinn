import type { TreeNode } from "../structure";
import type { LifeCycleDto, Source } from "../communication";
import type { RenderableDto } from "./RenderableDto";
import type { FunctionContainer } from "../engine";

export interface Renderable<TData = unknown> extends TreeNode, Source<LifeCycleDto> {
	/**
	 * The actual content of the Module
	 */
	get data(): TData;
	readonly dto: RenderableDto;

	/**
	 * A container for helper functions and
	 */
	readonly fnContainer?: FunctionContainer;

	/**
	 * Updates the provided portion of the content.
	 *
	 * @param content
	 */
	update?(content: Partial<TData>): void;
}
