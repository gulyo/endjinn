import type { Alias, Manager } from "../structure";
import type { AssignRendererToAreaArgs } from "./AssignRendererToAreaArgs";
import type { Area } from "./Area";

/**
 * A Layout is a special type of Renderer with additional features to display child Renderers.
 *
 * A child Renderer is a Renderer that can be accessed from the Layout using `getNode`.
 */
export interface Layout<TAlias extends Alias = Alias, TArea extends Alias = Alias> {
	/**
	 * Accessible Areas in the Layout
	 */
	readonly areas: Manager<Area<TAlias>, TArea>;

	/**
	 * Assign a child Renderer to an Area of the Layout.
	 *
	 * Omitting `area` keeps the Renderer in the Area it is already assigned to (e.g. to change only its `weight`).
	 * @param args
	 */
	assignRendererToArea(args: AssignRendererToAreaArgs<TAlias, TArea>): void;
}
