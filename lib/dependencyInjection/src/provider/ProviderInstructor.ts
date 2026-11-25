import { ProviderBase } from "./ProviderBase";
import type { DTO_TYPE, Instructor, Provider } from "@endjinn/interface";

export class ProviderInstructor extends ProviderBase<Instructor> {
	public constructor(dto: Provider<Instructor>[typeof DTO_TYPE]) {
		super(dto);
	}
}
