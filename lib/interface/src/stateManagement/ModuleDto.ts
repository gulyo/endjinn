import type { ProvidableTaggedDto } from "../injection";

export interface ModuleDto<TContent extends object = object> extends ProvidableTaggedDto {
	content: TContent;
}
