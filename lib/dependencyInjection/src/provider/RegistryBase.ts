import {
	type Manager,
	type Providable,
	ProviderName,
	type ProviderProvideArg,
	type Registry,
	type SystemArgs,
} from "@endjinn/interface";
import { ProviderBase } from "./ProviderBase";
import { ProviderMissingInstanceGeneratorError } from "../error";
import { resolveProvider } from "../util";
import { DEFAULT_DOMAIN } from "@endjinn/util";

export abstract class RegistryBase<TItem extends Providable = Providable>
	extends ProviderBase<TItem>
	implements Registry<TItem>
{
	protected _manager?: Manager<TItem>;

	declare public readonly dto: Registry<TItem>["dto"];

	protected constructor(dto: Registry<TItem>["dto"]) {
		super(dto);
	}

	public get manager(): Manager<TItem> {
		if (!this._manager) {
			this._manager = resolveProvider<Manager<TItem>>({
				containerProvider: this.sysArgs.providers,
				providerName: ProviderName.MANAGER,
			}).provide({
				dto: this.dto.manager,
				...this.translateAddressProvider({ provider: ProviderName.MANAGER }),
			});
		}
		return this._manager;
	}

	public override provide({ dto, ...rest }: ProviderProvideArg<TItem>): TItem {
		const { constructorContainer, key } = this.getAddress(rest);
		if (!constructorContainer[key]) {
			throw new ProviderMissingInstanceGeneratorError();
		}
		const item = new constructorContainer[key](dto);
		this.manager.addSafe({ uid: item.pUid, item });
		const args = this._domainArgsContainer[dto.domain ?? DEFAULT_DOMAIN];
		if (args) {
			item.domainArgs = args;
		}
		item.sysArgs = this.sysArgs;
		return item;
	}

	public override get sysArgs(): SystemArgs {
		return super.sysArgs;
	}

	public override set sysArgs(value: SystemArgs) {
		super.sysArgs = value;
	}
}
