import type { Registry, Renderer } from "@endjinn/interface";
import { RegistryBase } from "./RegistryBase";

export class RegistryRenderer extends RegistryBase<Renderer> {
	public constructor(dto: Registry<Renderer>["dto"]) {
		super(dto);
	}
}
