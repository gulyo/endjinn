import type { Block, Registry } from "@endjinn/interface";
import { RegistryBase } from "./RegistryBase";

export class RegistryBlock extends RegistryBase<Block> {
	public constructor(dto: Registry<Block>["dto"]) {
		super(dto);
	}
}
