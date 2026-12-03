import type { ProviderDto } from "./ProviderDto";
import type { Manager } from "../structure";
import type { Providable } from "./Providable";

export interface RegistryDto<TItem extends Providable> extends ProviderDto {
	manager: Manager<TItem>["dto"];
}
