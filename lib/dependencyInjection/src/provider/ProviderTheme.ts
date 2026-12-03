import { ProviderBase } from "./ProviderBase";
import type { Provider, Theme } from "@endjinn/interface";

export class ProviderTheme extends ProviderBase<Theme> {
	public constructor(dto: Provider<Theme>["dto"]) {
		super(dto);
	}
}
