import type { Module, Registry } from "@endjinn/interface";
import { RegistryBase } from "./RegistryBase";

export class RegistryModule extends RegistryBase<Module> {
	public constructor(dto: Registry<Module>["dto"]) {
		super(dto);
	}
}
