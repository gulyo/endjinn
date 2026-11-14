import { ProviderBase } from "./ProviderBase";
import type { Manager, ProviderDto } from "@endjinn/interface";

export class ProviderManager extends ProviderBase<Manager> {
	public constructor(dto: ProviderDto) {
		super(dto);
	}
}
