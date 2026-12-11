import {
	type LifeCycleDto,
	type Observable,
	type ProvidableConstructor,
	type Renderer,
	type TreeNode,
} from "@endjinn/interface";
import { withSource } from "@endjinn/dependency-injection";

/**
 * Creates a Renderer constructor that extends the given TreeNode base class.
 *
 * The class body relies on public `Providable` members only. The returned
 * constructor is typed with the public `Renderer` contract, keeping the
 * anonymous class's protected members out of the declaration emit.
 *
 * `render` defaults to a no-op; concrete renderers (e.g. UI kits) replace it with the function that triggers a re-render.
 */
export const createRendererBase = (baseClass: ProvidableConstructor<TreeNode>): ProvidableConstructor<Renderer> =>
	class RendererBase extends withSource(baseClass) implements Renderer {
		declare public readonly dto: Renderer["dto"];

		declare public readonly observable: Observable<LifeCycleDto>;

		public readonly render = (): unknown => undefined;
	};
