import { ProviderBase } from "./ProviderBase";
import type { Manager, Provider } from "@endjinn/interface";

export class ProviderManager extends ProviderBase<Manager> {
	public constructor(dto: Provider<Manager>["dto"]) {
		super(dto);
	}
}
