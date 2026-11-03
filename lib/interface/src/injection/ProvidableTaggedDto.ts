import type { ProvidableDto } from "./ProvidableDto";

export interface ProvidableTaggedDto extends ProvidableDto {
	tagContainer?: (string | number)[];
}
