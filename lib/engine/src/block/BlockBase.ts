import { ProvidableBase, resolveProvider } from "@endjinn/dependency-injection";
import {
	type Block,
	type DTO_TYPE,
	type FunctionContainer,
	type PathTree,
	ProviderName,
	type SystemArgs,
	type TreeNode,
} from "@endjinn/interface";
import { UninitializedTreeNodeError } from "../error";
import type { BlockBaseAddBlockArgs } from "../interface";

export class BlockBase<TData extends object = object, TFnContainer extends FunctionContainer = FunctionContainer>
	extends ProvidableBase
	implements Block<TData>
{
	declare protected readonly _dto: Block[typeof DTO_TYPE];
	protected _fnContainer: TFnContainer = {} as TFnContainer;
	declare public readonly [DTO_TYPE]: Block[typeof DTO_TYPE];

	protected treeNode?: TreeNode;

	public addNode(args: BlockBaseAddBlockArgs): void {
		return this.treeNode?.addNode(args);
	}

	public get fnContainer(): TFnContainer {
		return this._fnContainer;
	}

	public getAbsolute(path: PathTree): Block | undefined {
		if (!this.treeNode) {
			throw new UninitializedTreeNodeError();
		}
		return this.treeNode.getAbsolute(path) as Block;
	}

	public getData(): TData {
		return {} as TData;
	}

	public getNode(name: string): Block | undefined {
		if (!this.treeNode) {
			throw new UninitializedTreeNodeError();
		}
		return this.treeNode.getNode(name) as Block;
	}

	public getRelative(path: PathTree): Block | undefined {
		if (!this.treeNode) {
			throw new UninitializedTreeNodeError();
		}
		return this.treeNode.getRelative(path) as Block;
	}

	public override get sysArgs(): SystemArgs {
		return super.sysArgs;
	}

	public override set sysArgs(value: SystemArgs) {
		super.sysArgs = value;
		const provider = resolveProvider<TreeNode>({
			containerProvider: this.sysArgs.containerProvider,
			providerName: ProviderName.TREE_NODE,
		});
		const address = this.translateAddressProvider();
		this.treeNode = provider.provide({ dto: this._dto, ...address });
	}
}
