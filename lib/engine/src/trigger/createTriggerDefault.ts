import type { ProvidableConstructor, TreeNode, Trigger } from "@endjinn/interface";
import { createWatcherBase } from "../watcher";

/**
 * Creates the default Trigger constructor, a Watcher that calls `onActivateAction` whenever a watched Renderable
 * changed. The default `onActivateAction` does nothing.
 *
 * The class body relies on public `Providable` members only. The returned
 * constructor is typed with the public `Trigger` contract, keeping the
 * anonymous class's protected members out of the declaration emit.
 */
export const createTriggerDefault = (baseClass: ProvidableConstructor<TreeNode>): ProvidableConstructor<Trigger> =>
	class TriggerDefault extends createWatcherBase(baseClass) implements Trigger {
		declare public readonly dto: Trigger["dto"];

		public readonly onActivateAction: () => void = () => undefined;

		public override readonly onRenderableUpdate: Trigger["onRenderableUpdate"] = () => {
			this.onActivateAction();
		};
	};
