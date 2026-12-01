import type { DTO_TYPE, Module, Registry } from "@endjinn/interface";
import { RegistryBase } from "./RegistryBase";

export class RegistryModule extends RegistryBase<Module> {
	public constructor(dto: Registry<Module>[typeof DTO_TYPE]) {
		super(dto);
	}
}
