import type { Bucket, Registry } from "@endjinn/interface";
import { RegistryBase } from "./RegistryBase";

export class RegistryBucket extends RegistryBase<Bucket> {
	public constructor(dto: Registry<Bucket>["dto"]) {
		super(dto);
	}
}
