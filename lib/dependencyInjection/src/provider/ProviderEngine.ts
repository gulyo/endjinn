import type { DTO_TYPE, Engine, Provider } from "@endjinn/interface";
import { ProviderBase } from "./ProviderBase";

export class ProviderEngine extends ProviderBase<Engine> {
	public constructor(dto: Provider<Engine>[typeof DTO_TYPE]) {
		super(dto);
	}
}
