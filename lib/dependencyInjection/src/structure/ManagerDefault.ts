import { type DTO_TYPE, type Manager, type ManagerDto, type Providable, type PUid } from "@endjinn/interface";
import { ProvidableBase } from "../providable";
import { TakenUidAccessInManagerError, UnregisteredUidAccessInManagerError } from "../error";

/**
 * Default Manager for Providable instances
 */
export class ManagerDefault<TItem extends Providable = Providable, TUid extends string = PUid>
	extends ProvidableBase
	implements Manager<TItem, TUid>
{
	declare public readonly [DTO_TYPE]: Manager[typeof DTO_TYPE];
	protected readonly itemContainer: Map<TUid, TItem> = new Map();

	public constructor(dto: ManagerDto) {
		super(dto);
	}

	public add(uid: TUid, item: TItem): void {
		this.itemContainer.set(uid, item);
		item.addDisposeHandler(() => this.remove(uid));
	}

	public addSafe(uid: TUid, item: TItem) {
		if (this.itemContainer.has(uid)) {
			throw new TakenUidAccessInManagerError();
		}
		this.add(uid, item);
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
}
