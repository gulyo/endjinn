import type { Tagged } from "../injection";
import type { DataTransferObject } from "../communication";

/**
 * Standard structure of serializing Modules.
 *
 * The type parameter keeps the declared content type exactly (e.g. a state slice interface).
 */
export interface ModuleDto<TContent extends object = object> extends DataTransferObject {
	content: TContent;
	tagged?: Tagged["dto"];
}
