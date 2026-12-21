import {
	type Alias,
	LifeCycleEventType,
	type ProvidableConstructor,
	type Renderable,
	type Renderer,
	type TreeNode,
} from "@endjinn/interface";
import { createWatcherBase } from "../watcher";

/**
 * Creates a Renderer constructor that extends the given TreeNode base class.
 *
 * A Renderer is a Watcher that notifies its own subscribers (`UPDATED`) after `onRendererUpdate` ran, when a watched
 * Renderable changed.
 *
 * The class body relies on public `Providable` members only. The returned
 * constructor is typed with the public `Renderer` contract, keeping the
 * anonymous class's protected members out of the declaration emit.
 *
 * `render` defaults to a no-op; concrete renderers (e.g. UI kits) replace it with the function that triggers a re-render.
 */
export const createRendererBase = (baseClass: ProvidableConstructor<TreeNode>): ProvidableConstructor<Renderer> =>
	class RendererBase extends createWatcherBase(baseClass) implements Renderer {
		declare public readonly dto: Renderer["dto"];

		public override readonly onRenderableUpdate: Renderer["onRenderableUpdate"] = (args) => {
			this.onRendererUpdate(args);
			this.next({ type: LifeCycleEventType.UPDATED });
		};

		public readonly onRendererUpdate: (args: { renderable: Renderable; alias: Alias }) => void = () => undefined;

		public readonly render = (): unknown => undefined;
	};
