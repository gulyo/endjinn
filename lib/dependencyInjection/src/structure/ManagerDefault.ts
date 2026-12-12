import { type Alias, type Manager, type ManagerAddArgs, type Providable } from "@endjinn/interface";
import { ProvidableBase } from "../providable";
import { TakenUidAccessInManagerError, UnregisteredUidAccessInManagerError } from "../error";

/**
 * Default Manager for Providable instances
 */
export class ManagerDefault<TItem extends Providable = Providable, TUid extends Alias = Alias>
	extends ProvidableBase
	implements Manager<TItem, TUid>
{
	protected _onAddHandler?: (uid: TUid, item: TItem) => void;
	declare public readonly dto: Manager<TItem>["dto"];
	protected readonly itemContainer: Map<TUid, TItem> = new Map();

	public constructor(dto: Manager["dto"]) {
		super(dto);
	}

	public add({ uid, item }: ManagerAddArgs<TItem, TUid>): void {
		this.itemContainer.set(uid, item);
		this._onAddHandler?.(uid, item);
		item.addDisposeHandler(() => this.remove(uid));
	}

	public addSafe(args: ManagerAddArgs<TItem, TUid>) {
		if (this.itemContainer.has(args.uid)) {
			throw new TakenUidAccessInManagerError();
		}
		this.add(args);
	}

	public filter(fn: (item: TItem) => boolean): Iterable<TItem> {
		const result: TItem[] = [];
		this.itemContainer.forEach((item) => {
			if (fn(item)) {
				result.push(item);
			}
		});
		return result;
	}

	public get(uid: TUid): TItem | undefined {
		return this.itemContainer.get(uid);
	}

	public getSafe(uid: TUid): TItem {
		const item = this.get(uid);
		if (!item) {
			throw new UnregisteredUidAccessInManagerError();
		}
		return item;
	}

	public remove(uid: TUid): boolean {
		return this.itemContainer.delete(uid);
	}

	public setOnAddHandler(value: (uid: TUid, item: TItem) => void): void {
		this._onAddHandler = value;
	}

	public [Symbol.iterator](): Iterator<[TUid, TItem]> {
		return this.itemContainer[Symbol.iterator]();
	}
}
