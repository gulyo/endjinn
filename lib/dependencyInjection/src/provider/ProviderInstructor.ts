import { ProviderBase } from "./ProviderBase";
import type { Instructor, Provider } from "@endjinn/interface";

export class ProviderInstructor extends ProviderBase<Instructor> {
	public constructor(dto: Provider<Instructor>["dto"]) {
		super(dto);
	}
}
