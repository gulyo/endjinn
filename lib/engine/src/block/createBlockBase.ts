import {
	type Block,
	type DataTransferObject,
	type FunctionContainer,
	type LifeCycleDto,
	type Observable,
	type ProvidableConstructor,
	type TreeNode,
} from "@endjinn/interface";
import { announceDisposing, withSource } from "@endjinn/dependency-injection";

/**
 * Creates a Block constructor that extends the given TreeNode base class.
 *
 * The class body relies on public `Providable` members only. The returned
 * constructor is typed with the public `Block` contract, keeping the
 * anonymous class's protected members out of the declaration emit.
 */
export const createBlockBase = (baseClass: ProvidableConstructor<TreeNode>): ProvidableConstructor<Block> =>
	class BlockBase extends withSource(baseClass) implements Block {
		protected _fnContainer: FunctionContainer = {};
		declare public readonly dto: Block["dto"];

		declare public readonly observable: Observable<LifeCycleDto>;

		public data() {
			return {};
		}

		public get fnContainer(): FunctionContainer {
			return this._fnContainer;
		}

		/**
		 * The `dto` without its `content`: a Block has derived data only, so it is left out of the snapshot.
		 */
		public override structure(): DataTransferObject {
			const { content: _content, ...structure } = super.structure() as DataTransferObject & { content?: unknown };
			return structure;
		}

		/**
		 * Announces `LifeCycleEventType.DISPOSING` before anything is torn down, so subscribed Renderers can dispose
		 * themselves while the Block is still intact.
		 */
		public override [Symbol.dispose](): void {
			announceDisposing(this);
			super[Symbol.dispose]();
		}
	};
