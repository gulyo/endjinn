import {
	type Alias,
	type Area,
	type AssignRendererToAreaArgs,
	type Manager,
	type ProvidableConstructor,
	ProviderName,
	type Renderer,
	type SystemArgs,
} from "@endjinn/interface";
import type { LayoutReact, RendererReact } from "../../interface";
import { resolveProvider } from "@endjinn/dependency-injection";
import { AreasNotSetInLayoutError, RendererNotFoundInLayoutError } from "../../error";

export const createLayoutReactBase = <TAlias extends Alias = Alias, TArea extends Alias = Alias>(
	baseClass: ProvidableConstructor<RendererReact>,
): ProvidableConstructor<LayoutReact<TAlias, TArea>> =>
	class LayoutReactBase extends baseClass implements LayoutReact<TAlias, TArea> {
		#areas?: Manager<Area<TAlias>, TArea>;
		#rendererAreaMap: Map<TAlias, TArea> = new Map();

		public get areas() {
			if (!this.#areas) {
				throw new AreasNotSetInLayoutError();
			}
			return this.#areas;
		}

		public assignRendererToArea(args: AssignRendererToAreaArgs<TAlias, TArea>): void {
			const { alias, area, weight } = args;
			const areaFrom = this.areas.get(this.#rendererAreaMap.get(alias));
			const areaTo = this.areas.getSafe(area);
			const renderer = this.getNode(alias) as Renderer | undefined;
			if (!renderer) {
				throw new RendererNotFoundInLayoutError();
			}
			if (areaFrom !== areaTo) {
				areaFrom?.deleteEntry(alias);
			}
			areaTo.setEntry({ alias, renderer, weight });
		}

		public setUpAreas(): void {}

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
			this.setUpAreas();
		}
	};
