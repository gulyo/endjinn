import {
	type Alias,
	type Area,
	type AssignRendererToAreaArgs,
	type DataTransferObject,
	type LayoutAreasDto,
	type Manager,
	LifeCycleEventType,
	type ProvidableConstructor,
	ProviderName,
	type Renderer,
	type Subscription,
	type SystemArgs,
} from "@endjinn/interface";
import type { LayoutReact, RendererReact } from "../../interface";
import { resolveProvider } from "@endjinn/dependency-injection";
import { filter } from "rxjs";
import { AreasNotSetInLayoutError, RendererNotFoundInLayoutError } from "../../error";

export const createLayoutReactBase = <TAlias extends Alias = Alias, TArea extends Alias = Alias>(
	baseClass: ProvidableConstructor<RendererReact>,
): ProvidableConstructor<LayoutReact<TAlias, TArea>> =>
	class LayoutReactBase extends baseClass implements LayoutReact<TAlias, TArea> {
		#areas?: Manager<Area<TAlias>, TArea>;
		#areaSubscriptions: Subscription[] = [];
		#rendererAreaMap: Map<TAlias, TArea> = new Map();

		public get areas() {
			if (!this.#areas) {
				throw new AreasNotSetInLayoutError();
			}
			return this.#areas;
		}

		public assignRendererToArea(args: AssignRendererToAreaArgs<TAlias, TArea>): void {
			const { alias, area, weight } = args;
			const areaKeyTo = area ?? this.#rendererAreaMap.get(alias);
			const areaFrom = this.areas.get(this.#rendererAreaMap.get(alias));
			const areaTo = this.areas.getSafe(areaKeyTo);
			const renderer = this.getNode(alias) as Renderer | undefined;
			if (!renderer) {
				throw new RendererNotFoundInLayoutError();
			}
			if (areaFrom !== areaTo) {
				areaFrom?.deleteEntry(alias);
			}
			areaTo.setEntry({ alias, renderer, weight });
			if (areaKeyTo !== undefined) {
				this.#rendererAreaMap.set(alias, areaKeyTo);
			}
		}

		public setUpAreas(): void {}

		/**
		 * The structure of the Renderer plus `areas`: the alias and weight of every entry, by Area key.
		 */
		public override structure(): DataTransferObject {
			const areas: LayoutAreasDto = {};
			Array.from(this.#areas ?? []).forEach(([key, area]) => {
				areas[key] = area.getEntries().map(({ alias, weight }) => ({
					alias,
					...(weight === undefined ? {} : { weight }),
				}));
			});
			const structure = { ...super.structure(), areas };
			return structure;
		}

		public override [Symbol.dispose]() {
			this.#areaSubscriptions.forEach((subscription) => {
				subscription.unsubscribe();
			});
			this.#areaSubscriptions = [];
			if (this.#areas) {
				Array.from(this.#areas).forEach(([, area]) => {
					area[Symbol.dispose]();
				});
				this.#areas[Symbol.dispose]();
			}
			super[Symbol.dispose]();
		}

		public override get sysArgs() {
			return super.sysArgs;
		}

		public override set sysArgs(value: SystemArgs) {
			super.sysArgs = value;
			const providerManager = resolveProvider<Manager<Area<TAlias>, TArea>>({
				containerProvider: this.sysArgs.providers,
				providerName: ProviderName.MANAGER,
			});
			this.#areas = providerManager.provide({
				...this.translateAddressProvider({
					provider: ProviderName.MANAGER,
					address: {},
				}),
				dto: {},
			});
			this.#areas.setOnAddHandler((_uid, area) => {
				this.#areaSubscriptions.push(
					area.observable.pipe(filter(({ type }) => type === LifeCycleEventType.UPDATED)).subscribe(() => {
						this.refreshSnapshot();
						this.next({ type: LifeCycleEventType.UPDATED });
					}),
				);
			});
			this.setUpAreas();
		}
	};
