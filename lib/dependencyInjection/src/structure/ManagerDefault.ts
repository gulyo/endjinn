import { type DTO_TYPE, type Manager, type Providable, type SystemArgs } from "@endjinn/interface";
import { ProvidableBase } from "../providable";
import { TakenUidAccessInManagerError, UnregisteredUidAccessInManagerError } from "../error";
import { resolveProvider } from "../util";

/**
 * Default Manager for Providable instances
 */
export class ManagerDefault<TItem extends Providable = Providable, TUid extends string = string>
	extends ProvidableBase
	implements Manager<TItem, TUid>
{
	declare protected readonly _dto: Manager[typeof DTO_TYPE];
	protected _onAddHandler?: (uid: TUid, item: TItem) => void;
	declare public readonly [DTO_TYPE]: Manager[typeof DTO_TYPE];
	protected readonly itemContainer: Map<TUid, TItem> = new Map();

	public constructor(dto: Manager[typeof DTO_TYPE]) {
		super(dto);
	}

	public add(uid: TUid, item: TItem): void {
		this.itemContainer.set(uid, item);
		this._onAddHandler?.(uid, item);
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

	public setOnAddHandler(value: (uid: TUid, item: TItem) => void): void {
		this._onAddHandler = value;
	}

	public [Symbol.iterator](): Iterator<[TUid, TItem]> {
		return this.itemContainer[Symbol.iterator]();
	}

	public override get sysArgs(): SystemArgs {
		return super.sysArgs;
	}

	public override set sysArgs(value: SystemArgs) {
		super.sysArgs = value;
		this._dto.itemContainer.forEach(({ uid, dto }) => {
			const address = this.translateAddressProvider({
				provider: this._dto.providerName,
				address: { domain: dto.domain, key: dto.key },
			});
			// This is ugly, but TypeScript gets a bit confused around Providers in this case.
			const provider = resolveProvider<TItem>({
				containerProvider: this.sysArgs.containerProvider,
				providerName: this._dto.providerName,
			});
			const item = provider.provide({
				dto,
				...address,
			});
			this.add(uid as TUid, item);
		});
	}
}
