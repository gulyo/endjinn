import { ProviderBase } from "./ProviderBase";
import type { DTO_TYPE, Processor, Provider } from "@endjinn/interface";

export class ProviderProcessor extends ProviderBase<Processor> {
	public constructor(dto: Provider<Processor>[typeof DTO_TYPE]) {
		super(dto);
	}
}
