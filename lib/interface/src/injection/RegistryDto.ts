import type { ProviderDto } from "./ProviderDto";
import type { Manager } from "../structure";
import type { Providable } from "./Providable";
import type { DTO_TYPE } from "../branding";

export interface RegistryDto<TItem extends Providable> extends ProviderDto {
	manager: Manager<TItem>[typeof DTO_TYPE];
}
