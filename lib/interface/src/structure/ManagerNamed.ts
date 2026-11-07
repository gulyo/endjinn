import type { Providable } from "../injection";
import type { Manager } from "./Manager";

export interface ManagerNamed<TItem extends Providable = Providable> extends Manager<TItem> {
	getByName(name: string): TItem;
}
