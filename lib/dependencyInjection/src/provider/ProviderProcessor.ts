import { ProviderBase } from "./ProviderBase";
import type { Processor, Provider } from "@endjinn/interface";

export class ProviderProcessor extends ProviderBase<Processor> {
	public constructor(dto: Provider<Processor>["dto"]) {
		super(dto);
	}
}
