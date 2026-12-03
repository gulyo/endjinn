import { ProvidableBase } from "@endjinn/dependency-injection";
import {
	type Block,
	type DTO_TYPE,
	type FunctionContainer,
	ProviderName,
	type SystemArgs,
	type TreeNode,
} from "@endjinn/interface";
import { UninitializedTreeNodeError } from "../error";

export class BlockBase<TData extends object = object, TFnContainer extends FunctionContainer = FunctionContainer>
	extends ProvidableBase
	implements Block<TData, TFnContainer>
{
	declare protected readonly _dto: Block[typeof DTO_TYPE];
	protected _fnContainer: TFnContainer = {} as TFnContainer;
	protected _treeNode?: TreeNode<Block<TData, TFnContainer>>;

	declare public readonly [DTO_TYPE]: Block[typeof DTO_TYPE];

	public get fnContainer(): TFnContainer {
		return this._fnContainer;
	}

	public getData(): TData {
		return {} as TData;
	}

	public override get sysArgs(): SystemArgs {
		return super.sysArgs;
	}

	public override set sysArgs(value: SystemArgs) {
		super.sysArgs = value;
		const provider = this.sysArgs.containerProvider[ProviderName.TREE_NODE];
		const address = this.translateAddressProvider();
		this._treeNode = provider.provide({ dto: this._dto.treeNode, ...address }) as TreeNode<Block<TData, TFnContainer>>;
		this._treeNode.item = this;
	}

	public get treeNode(): TreeNode<Block<TData, TFnContainer>> {
		if (this._treeNode === undefined) {
			throw new UninitializedTreeNodeError();
		}
		return this._treeNode;
	}
}
