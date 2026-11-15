import type { Tagged } from "../injection";
import type { DataTransferObject, Observable } from "../communication";
import type { WithUid } from "./WithUid";
import type { DTO_TYPE } from "../branding";

/**
 * Standard structure of serializing Modules.
 *
 * The type parameter keeps the declared content type exactly (e.g. a state slice interface).
 */
export interface ModuleDto<TContent extends object = object> extends DataTransferObject, Partial<WithUid> {
	content: TContent;
	observable: Observable<TContent>[typeof DTO_TYPE];
	tagged: Tagged[typeof DTO_TYPE];
}
