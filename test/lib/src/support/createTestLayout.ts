import {
	type Alias,
	type Area,
	type AssignRendererToAreaArgs,
	type DataTransferObject,
	type LayoutAreasDto,
	type Manager,
	type ProvidableConstructor,
	ProviderName,
	type Renderer,
	type SystemArgs,
} from "@endjinn/interface";
import type { TestLayout } from "./TestLayout";
import { TEST_LAYOUT_AREAS } from "./testLayout.constant";

/**
 * A dummy Layout for tests: the Layout contract without rendering. It owns the `TEST_LAYOUT_AREAS` Areas, places its
 * child Renderers into them and lists them in `structure()` (like the kit's React Layouts), so
 * `ASSIGN_RENDERER_TO_AREA` and the Areas of a snapshot can be tested without a kit. Typed as a Renderer for the
 * Renderer Registry (like the kit's Layouts); `isLayout` recognizes it at run time.
 */
export const createTestLayout = (baseClass: ProvidableConstructor<Renderer>): ProvidableConstructor<Renderer> =>
	class TestLayoutDummy extends baseClass implements TestLayout {
		#areas?: Manager<Area>;
		#rendererAreaMap = new Map<Alias, Alias>();

		public get areas(): Manager<Area> {
			if (!this.#areas) {
				throw new Error("The Areas of the test Layout are not set up.");
			}
			return this.#areas;
		}

		public assignRendererToArea({ alias, area, weight }: AssignRendererToAreaArgs): void {
			const areaKeyTo = area ?? this.#rendererAreaMap.get(alias);
			const areaFrom = this.areas.get(this.#rendererAreaMap.get(alias));
			const areaTo = this.areas.getSafe(areaKeyTo);
			if (areaFrom !== areaTo) {
				areaFrom?.deleteEntry(alias);
			}
			areaTo.setEntry({ alias, renderer: this.getNode(alias) as Renderer, weight });
			if (areaKeyTo !== undefined) {
				this.#rendererAreaMap.set(alias, areaKeyTo);
			}
		}

		public override structure(): DataTransferObject {
			const areas: LayoutAreasDto = {};
			Array.from(this.#areas ?? []).forEach(([key, area]) => {
				areas[key] = area
					.getEntries()
					.map(({ alias, weight }) => (weight === undefined ? { alias } : { alias, weight }));
			});
			const structure = { ...super.structure(), areas };
			return structure;
		}

		public override [Symbol.dispose](): void {
			Array.from(this.#areas ?? []).forEach(([, area]) => {
				area[Symbol.dispose]();
			});
			this.#areas?.[Symbol.dispose]();
			super[Symbol.dispose]();
		}

		public override get sysArgs(): SystemArgs {
			return super.sysArgs;
		}

		public override set sysArgs(value: SystemArgs) {
			super.sysArgs = value;
			const addressManager = this.translateAddressProvider({ provider: ProviderName.MANAGER });
			this.#areas = this.sysArgs.providers[ProviderName.MANAGER].provide({
				...addressManager,
				dto: {},
			}) as Manager<Area>;
			const addressArea = this.translateAddressProvider({ provider: ProviderName.AREA });
			TEST_LAYOUT_AREAS.forEach((uid) => {
				this.areas.addSafe({
					uid,
					item: this.sysArgs.providers[ProviderName.AREA].provide({ ...addressArea, dto: {} }),
				});
			});
		}
	};
