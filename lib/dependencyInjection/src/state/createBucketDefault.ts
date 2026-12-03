import {
	type Bucket,
	type CommandCreateModuleDto,
	CommandType,
	type DTO_TYPE,
	type Manager,
	type Module,
	type ProvidableConstructor,
	ProviderName,
	type SystemArgs,
	type TreeNode,
} from "@endjinn/interface";
import { UninitializedProvidablePropertyError } from "../error";
import { resolveProvider } from "../util";
import { commandHeader } from "@endjinn/util";

/**
 * Creates a Bucket constructor that extends the given TreeNode base class.
 *
 * The class body relies on public `Providable` members only (`dto`,
 * `translateAddressProvider`, …). The returned constructor is typed with the
 * public `Bucket` contract, keeping the anonymous class's protected members
 * out of the declaration emit.
 */
export const createBucketDefault = (baseClass: ProvidableConstructor<TreeNode>): ProvidableConstructor<Bucket> =>
	class BucketDefault extends baseClass implements Bucket {
		protected _modules?: Manager<Module>;

		declare public readonly dto: Bucket[typeof DTO_TYPE];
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
				containerProvider: this.sysArgs.providers,
				providerName: ProviderName.MANAGER,
			}).provide({
				dto: this.dto.modules,
				...this.translateAddressProvider({ provider: ProviderName.MANAGER }),
			});
			this.dto.modules.itemContainer?.forEach(({ uid, dto }) => {
				this.instruct({
					...commandHeader(),
					type: CommandType.CREATE_MODULE,
					bucketPUid: this.pUid,
					uid,
					dto,
				} satisfies CommandCreateModuleDto);
			});
		}
	};
