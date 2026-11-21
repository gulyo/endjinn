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

export class BucketDefault extends ProvidableBase implements Bucket {
	declare protected readonly _dto: Bucket[typeof DTO_TYPE];
	protected _moduleManager?: Manager<Module>;

	declare public readonly [DTO_TYPE]: Bucket[typeof DTO_TYPE];

	public get moduleManager(): Manager<Module> {
		if (!this._moduleManager) {
			throw new UninitializedProvidablePropertyError();
		}
		return this._moduleManager;
	}

	public override get sysArgs(): SystemArgs {
		return super.sysArgs;
	}

	public override set sysArgs(value: SystemArgs) {
		super.sysArgs = value;
		this._moduleManager = this.sysArgs.containerProvider[ProviderName.MANAGER].provide({
			dto: this._dto.moduleManager,
			...this.translateAddressProvider({ provider: ProviderName.MANAGER }),
		}) as Manager<Module>;
	}

	public get uid(): string {
		return this._dto.uid ?? this.pUid;
	}
}
