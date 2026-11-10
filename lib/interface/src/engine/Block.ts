import type { Providable } from "../injection";
import { type DTO_TYPE } from "../branding";
import type { Named } from "../structure";
import type { BlockDto } from "./BlockDto";

export interface Block extends Providable, Named {
	readonly [DTO_TYPE]: BlockDto;
}
