import {
	type DTO_TYPE,
	type Manager,
	type Providable,
	ProviderName,
	type ProviderProvideArg,
	type Registry,
	type SystemArgs,
} from "@endjinn/interface";
import { ProviderBase } from "./ProviderBase";
import { ProviderMissingInstanceGeneratorError, UninitializedManagerError } from "../error";
import { resolveProvider } from "../util";
import { DEFAULT_DOMAIN } from "@endjinn/util";

export abstract class RegistryBase<TItem extends Providable = Providable>
	extends ProviderBase<TItem>
	implements Registry<TItem>
{
	declare protected readonly _dto: Registry<TItem>[typeof DTO_TYPE];
	protected _manager?: Manager<TItem>;

	declare public readonly [DTO_TYPE]: Registry<TItem>[typeof DTO_TYPE];

	protected constructor(dto: Registry<TItem>[typeof DTO_TYPE]) {
		super(dto);
	}

	public get manager(): Manager<TItem> {
		if (!this._manager) {
			throw new UninitializedManagerError();
		}
		return this._manager;
	}

	public override provide({ dto, ...rest }: ProviderProvideArg<TItem>): TItem {
		const { constructorContainer, key } = this.getAddress(rest);
		if (!constructorContainer[key]) {
			throw new ProviderMissingInstanceGeneratorError();
		}
		const item = new constructorContainer[key](dto) as TItem;
		this._manager?.addSafe({ uid: item.pUid, item });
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
		this._manager = resolveProvider<Manager<TItem>>({
			containerProvider: this.sysArgs.containerProvider,
			providerName: ProviderName.MANAGER,
		}).provide({
			dto: this._dto.manager,
			...this.translateAddressProvider({ provider: ProviderName.MANAGER }),
		});
	}
}
