import { createModuleBase } from "./createModuleBase";
import { LifeCycleEventType, type Module, type ProvidableConstructor, type TreeNode } from "@endjinn/interface";

export const createModuleDefault = (baseClass: ProvidableConstructor<TreeNode>): ProvidableConstructor<Module> =>
	class ModuleDefault extends createModuleBase(baseClass) {
		#content: object;

		public constructor(dto: Module["dto"]) {
			super(dto);
			this.#content = dto.content as object;
		}

		public override get data(): object {
			return this.#content;
		}

		public override update(content: object): void {
			this.#content = {
				...this.#content,
				...content,
			};
			this.next({ type: LifeCycleEventType.UPDATED });
		}
	};
