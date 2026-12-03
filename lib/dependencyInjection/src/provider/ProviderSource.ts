import { ProviderBase } from "./ProviderBase";
import type { Provider, Source } from "@endjinn/interface";

export class ProviderSource extends ProviderBase<Source> {
	public constructor(dto: Provider<Source>["dto"]) {
		super(dto);
	}
}
