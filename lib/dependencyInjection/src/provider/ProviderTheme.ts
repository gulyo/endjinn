import { ProviderBase } from "./ProviderBase";
import type { DTO_TYPE, Provider, Theme } from "@endjinn/interface";

export class ProviderTheme extends ProviderBase<Theme> {
	public constructor(dto: Provider<Theme>[typeof DTO_TYPE]) {
		super(dto);
	}
}
