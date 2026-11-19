import { ProviderBase } from "./ProviderBase";
import type { DTO_TYPE, Provider, Tagged } from "@endjinn/interface";

export class ProviderTagged extends ProviderBase<Tagged> {
	public constructor(dto: Provider<Tagged>[typeof DTO_TYPE]) {
		super(dto);
	}
}
