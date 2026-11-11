import type { ProvidableTaggedDto } from "../injection";
import type { NamedDto } from "../structure";

export interface ModuleDto<TContent extends object = object> extends ProvidableTaggedDto, NamedDto {
	content: TContent;
}
