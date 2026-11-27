import type { Block, DTO_TYPE, Provider } from "@endjinn/interface";
import { RegistryBase } from "./RegistryBase";

export class RegistryBlock extends RegistryBase<Block> {
	public constructor(dto: Provider<Block>[typeof DTO_TYPE]) {
		super(dto);
	}
}
