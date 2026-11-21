import type { Bucket, DTO_TYPE, Provider } from "@endjinn/interface";
import { RegistryBase } from "./RegistryBase";

export class RegistryBucket extends RegistryBase<Bucket> {
	public constructor(dto: Provider<Bucket>[typeof DTO_TYPE]) {
		super(dto);
	}
}
