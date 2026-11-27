import type { DTO_TYPE, Engine, Provider } from "@endjinn/interface";
import { RegistryBase } from "./RegistryBase";

export class RegistryEngine extends RegistryBase<Engine> {
	public constructor(dto: Provider<Engine>[typeof DTO_TYPE]) {
		super(dto);
	}
}
