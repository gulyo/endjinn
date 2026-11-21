import { ProvidableBase } from "../providable";
import {
	type DTO_TYPE,
	type Module,
	type Observable,
	ProviderName,
	type Source,
	type SystemArgs,
	type Tagged,
} from "@endjinn/interface";
import { UninitializedProvidablePropertyError } from "../error";

export abstract class ModuleBase<TContent extends object = object> extends ProvidableBase implements Module<TContent> {
	declare protected readonly _dto: Module<TContent>[typeof DTO_TYPE];
	protected _tagged?: Tagged;
	declare public readonly [DTO_TYPE]: Module<TContent>[typeof DTO_TYPE];

	protected source?: Source<TContent>;

	public abstract get content(): TContent;

	public get observable(): Observable<TContent> {
		if (!this.source) {
			throw new UninitializedProvidablePropertyError();
		}
		return this.source.observable;
	}

	public override get sysArgs(): SystemArgs {
		return super.sysArgs;
	}

	public override set sysArgs(value: SystemArgs) {
		super.sysArgs = value;
		this.source = this.sysArgs.containerProvider[ProviderName.SOURCE].provide({
			dto: {},
			...this.translateAddressProvider({ provider: ProviderName.SOURCE }),
		});
		this._tagged = this.sysArgs.containerProvider[ProviderName.TAGGED].provide({
			dto: this._dto.tagged,
			...this.translateAddressProvider({ provider: ProviderName.TAGGED }),
		});
	}

	public get tagged(): Tagged {
		if (!this._tagged) {
			throw new UninitializedProvidablePropertyError();
		}
		return this._tagged;
	}

	public get uid(): string {
		return this._dto.uid ?? this.pUid;
	}

	public abstract update(content: Partial<TContent>): void;
}
