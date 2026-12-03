import type { Engine, Provider } from "@endjinn/interface";
import { ProviderBase } from "./ProviderBase";

export class ProviderEngine extends ProviderBase<Engine> {
	public constructor(dto: Provider<Engine>["dto"]) {
		super(dto);
	}
}
