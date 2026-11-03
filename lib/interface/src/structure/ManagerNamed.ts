import type { Providable } from "../injection";
import type { DataTransferObject } from "../communication";
import type { Manager } from "./Manager";

export interface ManagerNamed<
	TItem extends Providable = Providable,
	TDto extends DataTransferObject = DataTransferObject,
> extends Manager<TItem, TDto> {
	getByName(name: string): TItem;
}
