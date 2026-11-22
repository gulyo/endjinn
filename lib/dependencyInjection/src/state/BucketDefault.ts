import {
	type Bucket,
	type DTO_TYPE,
	type Manager,
	type Module,
	ProviderName,
	type SystemArgs,
} from "@endjinn/interface";
import { ProvidableBase } from "@endjinn/dependency-injection";
import { UninitializedProvidablePropertyError } from "../error";
import { resolveProvider } from "../util/resolveProvider";

export class BucketDefault extends ProvidableBase implements Bucket {
	declare protected readonly _dto: Bucket[typeof DTO_TYPE];
	protected _moduleManager?: Manager<Module>;

	declare public readonly [DTO_TYPE]: Bucket[typeof DTO_TYPE];

	public createModule(dto: Module[typeof DTO_TYPE]): Module {
		const address = this.translateAddressProvider({ provider: ProviderName.MODULE });
		const module = this.sysArgs.containerProvider["providerModule"].provide({ dto, ...address });
		this.moduleManager.addSafe(module.uid, module);
		module.addDisposeHandler(() => {
			this.moduleManager.remove(module.uid);
		});
		return module;
	}

	public get moduleManager(): Manager<Module> {
		if (!this._moduleManager) {
			throw new UninitializedProvidablePropertyError();
		}
		return this._moduleManager;
	}

	public override [Symbol.dispose]() {
		for (const [_, module] of this.moduleManager) {
			module[Symbol.dispose]();
		}
		super[Symbol.dispose]();
	}

	public override get sysArgs(): SystemArgs {
		return super.sysArgs;
	}

	public override set sysArgs(value: SystemArgs) {
		super.sysArgs = value;
		this._moduleManager = resolveProvider<Manager<Module>>(
			this.sysArgs.containerProvider,
			ProviderName.MANAGER,
		).provide({
			dto: this._dto.moduleManager,
			...this.translateAddressProvider({ provider: ProviderName.MANAGER }),
		});
	}

	public get uid(): string {
		return this._dto.uid ?? this.pUid;
	}
}
