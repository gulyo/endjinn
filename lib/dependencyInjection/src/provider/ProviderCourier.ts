import { ProviderBase } from "./ProviderBase";
import type { Courier, Provider } from "@endjinn/interface";

export class ProviderCourier extends ProviderBase<Courier> {
	public constructor(dto: Provider<Courier>["dto"]) {
		super(dto);
	}
}
