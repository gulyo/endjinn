import { type DTO_TYPE, type Manager, type Providable, type Registry } from "@endjinn/interface";
import { ProviderBase } from "./ProviderBase";

export abstract class RegistryBase<TItem extends Providable = Providable>
	extends ProviderBase<TItem>
	implements Registry<TItem>
{
	protected _manager?: Manager<TItem>;

	protected constructor(dto: Registry<TItem>[typeof DTO_TYPE]) {
		super(dto);
	}

	public get manager(): Manager<TItem> {
		throw new Error();
	}
}
