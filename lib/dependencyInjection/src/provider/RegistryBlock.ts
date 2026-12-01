import type { Block, DTO_TYPE, Registry } from "@endjinn/interface";
import { RegistryBase } from "./RegistryBase";

export class RegistryBlock extends RegistryBase<Block> {
	public constructor(dto: Registry<Block>[typeof DTO_TYPE]) {
		super(dto);
	}
}
