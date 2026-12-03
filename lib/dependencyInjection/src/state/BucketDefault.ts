import {
	type Bucket,
	type CommandCreateModuleDto,
	CommandType,
	type DTO_TYPE,
	type Manager,
	type Module,
	ProviderName,
	type SystemArgs,
	type TreeNode,
} from "@endjinn/interface";
import { ProvidableBase } from "@endjinn/dependency-injection";
import { UninitializedProvidablePropertyError } from "../error";
import { resolveProvider } from "../util";
import { commandHeader } from "@endjinn/util";

export class BucketDefault extends ProvidableBase implements Bucket {
	declare protected readonly _dto: Bucket[typeof DTO_TYPE];
	protected _modules?: Manager<Module>;
	protected _treeNode?: TreeNode<Bucket>;

	declare public readonly [DTO_TYPE]: Bucket[typeof DTO_TYPE];

	public addModule({ uid, module }: { uid: string; module: Module }): void {
		this.modules.addSafe({ uid, item: module });
	}

	public get modules(): Manager<Module> {
		if (!this._modules) {
			throw new UninitializedProvidablePropertyError();
		}
		return this._modules;
	}

	public override [Symbol.dispose]() {
		for (const [_, module] of this.modules) {
			module[Symbol.dispose]();
		}
		super[Symbol.dispose]();
	}

	public override get sysArgs(): SystemArgs {
		return super.sysArgs;
	}

	public override set sysArgs(value: SystemArgs) {
		super.sysArgs = value;
		this._modules = resolveProvider<Manager<Module>>({
			containerProvider: this.sysArgs.containerProvider,
			providerName: ProviderName.MANAGER,
		}).provide({
			dto: this._dto.modules,
			...this.translateAddressProvider({ provider: ProviderName.MANAGER }),
		});
		this._dto.modules.itemContainer?.forEach(({ uid, dto }) => {
			this.instruct({
				...commandHeader(),
				type: CommandType.CREATE_MODULE,
				bucketPUid: this.pUid,
				uid,
				dto,
			} satisfies CommandCreateModuleDto);
		});

		const provider = this.sysArgs.containerProvider[ProviderName.TREE_NODE];
		const address = this.translateAddressProvider();
		this._treeNode = provider.provide({ dto: this._dto.treeNode, ...address }) as TreeNode<Bucket>;
		this._treeNode.item = this;
	}

	public get treeNode(): TreeNode<Bucket> {
		if (this._treeNode === undefined) {
			throw new UninitializedProvidablePropertyError();
		}
		return this._treeNode;
	}
}
