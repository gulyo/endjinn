import {
	type LifeCycleDto,
	type Module,
	type Observable,
	type ProvidableConstructor,
	type TreeNode,
} from "@endjinn/interface";
import { withSource } from "../communication";

export const createModuleBase = (baseClass: ProvidableConstructor<TreeNode>): ProvidableConstructor<Module> =>
	class ModuleBase extends withSource(baseClass) implements Module {
		declare public readonly dto: Module<object>["dto"];

		declare public readonly observable: Observable<LifeCycleDto>;

		public get data(): unknown {
			return {};
		}

		public update(): void {}
	};
