import type { DataTransferObject } from "../communication";
import type { ProvidableDto } from "../injection";

/**
 * Standard structure of serializing Managers
 */
export interface ManagerDto<TItem extends DataTransferObject = DataTransferObject> extends ProvidableDto {
	itemContainer: TItem[];
}
