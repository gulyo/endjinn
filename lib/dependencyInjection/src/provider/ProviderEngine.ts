import type { Engine, ProviderDto } from "@endjinn/interface";
import { ProviderBase } from "./ProviderBase";

export class ProviderEngine extends ProviderBase<Engine> {
	public constructor(dto: ProviderDto) {
		super(dto);
	}
}
