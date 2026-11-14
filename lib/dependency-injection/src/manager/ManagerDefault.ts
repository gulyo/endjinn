import { type DTO_TYPE, type Manager, type ManagerDto, type Providable, type PUid } from "@endjinn/interface";
import { ProvidableBase } from "../providable";

/**
 * Default Manager for Providable instances
 */
export class ManagerDefault<TItem extends Providable = Providable> extends ProvidableBase implements Manager<TItem> {
	declare [DTO_TYPE]: ManagerDto;
	protected readonly itemContainer: Map<PUid, TItem> = new Map<PUid, TItem>();

	public constructor(dto: ManagerDto) {
		super(dto);
	}

	public add(item: TItem): Manager<TItem> {
		this.itemContainer.set(item.pUid, item);
		item.addDisposeHandler(() => this.remove(item.pUid));
		return this;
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

	public remove(pUid: PUid): boolean {
		return this.itemContainer.delete(pUid);
	}
}
