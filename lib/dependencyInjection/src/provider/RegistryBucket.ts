import type { Bucket, DTO_TYPE, Registry } from "@endjinn/interface";
import { RegistryBase } from "./RegistryBase";

export class RegistryBucket extends RegistryBase<Bucket> {
	public constructor(dto: Registry<Bucket>[typeof DTO_TYPE]) {
		super(dto);
	}
}
