import type { DataTransferObject } from "../communication";

/**
 * Standard structure of serializing Managers
 */
export interface ManagerDto<TDto extends DataTransferObject = DataTransferObject> extends DataTransferObject {
	itemContainer: TDto[];
}
