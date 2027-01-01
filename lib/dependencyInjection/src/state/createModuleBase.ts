import {
	type DataTransferObject,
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
		 * Structure plus the current payload as `content`, read from the state (`data`), not from the stale `dto`.
		 */
		public override serialize(): DataTransferObject {
			const serialized = { ...super.serialize(), content: this.data };
			return serialized;
		}

		/**
		 * The `dto` without its `content`: the payload is not part of the structure.
		 */
		public override structure(): DataTransferObject {
			const { content: _content, ...structure } = super.structure() as DataTransferObject & { content?: unknown };
			return structure;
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
