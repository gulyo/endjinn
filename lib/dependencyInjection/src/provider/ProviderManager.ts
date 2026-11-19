import { ProviderBase } from "./ProviderBase";
import type { DTO_TYPE, Manager, Provider } from "@endjinn/interface";

export class ProviderManager extends ProviderBase<Manager> {
	public constructor(dto: Provider<Manager>[typeof DTO_TYPE]) {
		super(dto);
	}
}
