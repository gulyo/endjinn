import { ProviderBase } from "./ProviderBase";
import type { DTO_TYPE, Provider, Source } from "@endjinn/interface";

export class ProviderSource extends ProviderBase<Source> {
	public constructor(dto: Provider<Source>[typeof DTO_TYPE]) {
		super(dto);
	}
}
