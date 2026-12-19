import type { RendererReact } from "./RendererReact";
import type { Alias, Layout } from "@endjinn/interface";

/**
 * A Layout rendered with React.
 */
export interface LayoutReact<TAlias extends Alias = Alias, TArea extends Alias = Alias>
	extends RendererReact<TAlias>, Layout<TAlias, TArea> {
	/**
	 * Hook called once the Layout's `sysArgs` and `areas` Manager are ready.
	 * Concrete Layouts override it to create their Areas and add them to `areas`.
	 */
	setUpAreas(): void;
}
