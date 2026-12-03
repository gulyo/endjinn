import { ProviderBase } from "./ProviderBase";
import type { Provider, Tagged } from "@endjinn/interface";

export class ProviderTagged extends ProviderBase<Tagged> {
	public constructor(dto: Provider<Tagged>["dto"]) {
		super(dto);
	}
}
