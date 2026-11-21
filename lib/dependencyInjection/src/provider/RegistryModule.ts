import type { DTO_TYPE, Module, Provider } from "@endjinn/interface";
import { RegistryBase } from "./RegistryBase";

export class RegistryModule extends RegistryBase<Module> {
	public constructor(dto: Provider<Module>[typeof DTO_TYPE]) {
		super(dto);
	}
}
