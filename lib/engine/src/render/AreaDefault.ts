import {
	type Alias,
	type Area,
	type AreaEntry,
	type LifeCycleDto,
	LifeCycleEventType,
	type Observable,
	type PUid,
	type Renderer,
} from "@endjinn/interface";
import { announceDisposing, ProvidableBase, withSource } from "@endjinn/dependency-injection";
import { MissingRendererInAreaError } from "../error";
import { DEFAULT_RENDERER_WEIGHT } from "@endjinn/util";

export class AreaDefault<TAlias extends Alias = Alias> extends withSource(ProvidableBase) implements Area<TAlias> {
	#disposeHandlerIds: Map<TAlias, PUid> = new Map();
	#entries: Map<TAlias, AreaEntry<TAlias>> = new Map();
	#renderers: Renderer[] = [];
	declare public readonly observable: Observable<LifeCycleDto>;

	public deleteEntry(alias: TAlias): void {
		this.#entries.delete(alias);
		this.#disposeHandlerIds.delete(alias);
		this.updateRenderers();
	}

	public getEntries(): AreaEntry[] {
		return Array.from(this.#entries.values());
	}

	public getRenderer(alias: TAlias): Renderer {
		const renderer = this.#entries.get(alias)?.renderer;
		if (!renderer) {
			throw new MissingRendererInAreaError();
		}
		return renderer;
	}

	public setEntry(entry: AreaEntry<TAlias>): void {
		const { alias, renderer } = entry;
		const currentEntry = this.#entries.get(alias);
		if (!currentEntry) {
			const pUid = renderer.addDisposeHandler(() => {
				this.deleteEntry(alias);
			});
			this.#disposeHandlerIds.set(alias, pUid);
		}
		this.#entries.set(alias, entry);
		this.updateRenderers();
	}

	public override [Symbol.dispose]() {
		announceDisposing(this);
		this.#entries.forEach(({ alias, renderer }) => {
			const pUid = this.#disposeHandlerIds.get(alias);
			if (!pUid) {
				return;
			}
			renderer.removeDisposeHandler(pUid);
			this.#disposeHandlerIds.delete(alias);
		});
		this.#renderers = [];
		this.#entries.clear();
		super[Symbol.dispose]();
	}

	public [Symbol.iterator](): Iterator<Renderer<TAlias>> {
		return this.#renderers[Symbol.iterator]();
	}

	private updateRenderers() {
		this.#renderers = Array.from(this.#entries.values())
			.sort(({ weight: a }, { weight: b }) => (a ?? DEFAULT_RENDERER_WEIGHT) - (b ?? DEFAULT_RENDERER_WEIGHT))
			.map(({ renderer }) => renderer);
		this.next({ type: LifeCycleEventType.UPDATED });
	}
}
