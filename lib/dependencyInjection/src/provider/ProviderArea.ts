import type { Area, Provider } from "@endjinn/interface";
import { ProviderBase } from "./ProviderBase";

export class ProviderArea extends ProviderBase<Area> {
	public constructor(dto: Provider<Area>["dto"]) {
		super(dto);
	}
}
