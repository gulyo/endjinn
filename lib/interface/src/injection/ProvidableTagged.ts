import type { Providable } from "./Providable";
import { type DTO_TYPE } from "../branding";
import type { ProvidableTaggedDto } from "./ProvidableTaggedDto";

export interface ProvidableTagged extends Providable {
	readonly [DTO_TYPE]: ProvidableTaggedDto;

	tagContainer?: Set<string | number>;
}
