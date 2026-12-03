import { ProvidableBase } from "../providable";
import {
	type Module,
	type Observable,
	ProviderName,
	type Source,
	type SystemArgs,
	type Tagged,
} from "@endjinn/interface";
import { UninitializedProvidablePropertyError } from "../error";

export abstract class ModuleBase<TContent extends object = object> extends ProvidableBase implements Module<TContent> {
	protected _tagged?: Tagged;
	declare public readonly dto: Module<TContent>["dto"];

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
		this.source = this.sysArgs.providers[ProviderName.SOURCE].provide({
			dto: {},
			...this.translateAddressProvider({ provider: ProviderName.SOURCE }),
		});
		this._tagged = this.sysArgs.providers[ProviderName.TAGGED].provide({
			dto: this.dto.tagged ?? {},
			...this.translateAddressProvider({ provider: ProviderName.TAGGED }),
		});
	}

	public get tagged(): Tagged {
		if (!this._tagged) {
			throw new UninitializedProvidablePropertyError();
		}
		return this._tagged;
	}

	public abstract update(content: Partial<TContent>): void;
}
