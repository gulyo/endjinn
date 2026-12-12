import type { Providable } from "../injection";
import type { Alias } from "./Alias";

export interface ManagerAddArgs<TItem extends Providable = Providable, TUid extends Alias = Alias> {
	item: TItem;
	uid: TUid;
}
