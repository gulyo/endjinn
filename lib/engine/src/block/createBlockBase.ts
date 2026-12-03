import { type Block, type FunctionContainer, type ProvidableConstructor, type TreeNode } from "@endjinn/interface";

/**
 * Creates a Block constructor that extends the given TreeNode base class.
 *
 * The class body relies on public `Providable` members only. The returned
 * constructor is typed with the public `Block` contract, keeping the
 * anonymous class's protected members out of the declaration emit.
 */
export const createBlockBase = <TData extends object = object>(
	baseClass: ProvidableConstructor<TreeNode>,
): ProvidableConstructor<Block<TData>> =>
	class BlockBase extends baseClass implements Block<TData> {
		protected _fnContainer: FunctionContainer = {};

		declare public readonly dto: Block["dto"];

		public get fnContainer(): FunctionContainer {
			return this._fnContainer;
		}

		public getData(): TData {
			return {} as TData;
		}
	};
