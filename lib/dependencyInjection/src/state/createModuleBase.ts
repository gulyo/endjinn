import {
	type LifeCycleDto,
	type Module,
	type Observable,
	type ProvidableConstructor,
	type TreeNode,
} from "@endjinn/interface";
import { announceDisposing, withSource } from "../communication";

export const createModuleBase = (baseClass: ProvidableConstructor<TreeNode>): ProvidableConstructor<Module> =>
	class ModuleBase extends withSource(baseClass) implements Module {
		declare public readonly dto: Module<object>["dto"];

		declare public readonly observable: Observable<LifeCycleDto>;

		public get data(): unknown {
			return {};
		}

		/**
		 * Announces `LifeCycleEventType.DISPOSING` before anything is torn down, so subscribed Renderers can dispose
		 * themselves while the Module is still intact.
		 */
		public override [Symbol.dispose](): void {
			announceDisposing(this);
			super[Symbol.dispose]();
		}

		public update(): void {}
	};
