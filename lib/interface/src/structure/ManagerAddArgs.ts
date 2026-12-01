import type { Providable } from "../injection";

export interface ManagerAddArgs<TItem extends Providable = Providable, TUid extends string = string> {
	item: TItem;
	uid: TUid;
}
