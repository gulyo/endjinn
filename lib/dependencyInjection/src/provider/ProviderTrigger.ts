import { ProviderBase } from "./ProviderBase";
import type { Provider, Trigger } from "@endjinn/interface";

export class ProviderTrigger extends ProviderBase<Trigger> {
	public constructor(dto: Provider<Trigger>["dto"]) {
		super(dto);
	}
}
