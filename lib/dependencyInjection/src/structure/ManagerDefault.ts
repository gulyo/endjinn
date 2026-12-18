import { type Alias, type Manager, type ManagerAddArgs, type Providable, type PUid } from "@endjinn/interface";
import { ProvidableBase } from "../providable";
import { TakenUidAccessInManagerError, UnregisteredUidAccessInManagerError } from "../error";

/**
 * Default Manager for Providable instances
 */
export class ManagerDefault<TItem extends Providable = Providable, TUid extends Alias = Alias>
	extends ProvidableBase
	implements Manager<TItem, TUid>
{
	#disposeHandlerIds: Map<TUid, PUid> = new Map();
	#itemContainer: Map<TUid, TItem> = new Map();
	#onAddHandler?: (uid: TUid, item: TItem) => void;
	declare public readonly dto: Manager<TItem>["dto"];

	public constructor(dto: Manager["dto"]) {
		super(dto);
	}

	public add({ uid, item }: ManagerAddArgs<TItem, TUid>): void {
		this.#itemContainer.set(uid, item);
		this.#onAddHandler?.(uid, item);
		const pUid = item.addDisposeHandler(() => this.remove(uid));
		this.#disposeHandlerIds.set(uid, pUid);
	}

	public addSafe(args: ManagerAddArgs<TItem, TUid>) {
		if (this.#itemContainer.has(args.uid)) {
			throw new TakenUidAccessInManagerError();
		}
		this.add(args);
	}

	public filter(fn: (item: TItem) => boolean): Iterable<TItem> {
		const result: TItem[] = [];
		this.#itemContainer.forEach((item) => {
			if (fn(item)) {
				result.push(item);
			}
		});
		return result;
	}

	public get(uid?: TUid): TItem | undefined {
		if (uid === undefined) {
			return undefined;
		}
		return this.#itemContainer.get(uid);
	}

	public getSafe(uid?: TUid): TItem {
		const item = this.get(uid);
		if (!item) {
			throw new UnregisteredUidAccessInManagerError();
		}
		return item;
	}

	public remove(uid: TUid): boolean {
		const pUid = this.#disposeHandlerIds.get(uid);
		if (pUid) {
			this.#itemContainer.get(uid)?.removeDisposeHandler(pUid);
			this.#disposeHandlerIds.delete(uid);
		}
		return this.#itemContainer.delete(uid);
	}

	public setOnAddHandler(value: (uid: TUid, item: TItem) => void): void {
		this.#onAddHandler = value;
	}

	public override [Symbol.dispose]() {
		this.#itemContainer.forEach((item, uid) => {
			const pUid = this.#disposeHandlerIds.get(uid);
			if (!pUid) {
				return;
			}
			item.removeDisposeHandler(pUid);
			this.#disposeHandlerIds.delete(uid);
		});
		this.#itemContainer.clear();

		super[Symbol.dispose]();
	}

	public [Symbol.iterator](): Iterator<[TUid, TItem]> {
		return this.#itemContainer[Symbol.iterator]();
	}
}
