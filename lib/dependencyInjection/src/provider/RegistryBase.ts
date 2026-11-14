import { type Manager, type Providable, type ProviderDto, type Registry } from "@endjinn/interface";
import { ProviderBase } from "./ProviderBase";

export abstract class RegistryBase<TItem extends Providable = Providable>
	extends ProviderBase<TItem>
	implements Registry<TItem>
{
	protected _manager?: Manager<TItem>;

	public constructor(dto: ProviderDto) {
		super(dto);
	}

	public get manager(): Manager<TItem> {
		throw new Error();
	}
}
