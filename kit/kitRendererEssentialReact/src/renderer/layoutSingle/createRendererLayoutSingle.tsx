import {
	type Area,
	type Manager,
	type ProvidableConstructor,
	ProviderName,
	type Renderable,
	type Renderer,
} from "@endjinn/interface";
import type { RendererLayoutSingleAlias } from "./RendererLayoutSingleAlias";
import type { RendererLayoutSingleArea } from "./RendererLayoutSingleArea";
import type { RendererLayoutSingleComponentProps } from "./RendererLayoutSingleComponentProps";
import { RendererLayoutSingleComponent } from "./RendererLayoutSingleComponent";
import { LAYOUT_SINGLE_AREA_MAIN } from "./layoutSingle.constant";
import type { EnDjinnComponentProps, LayoutReact } from "../../interface";

/**
 * Layout with a single Area ("main"), configured by one `ModuleLayout` Module bound to the `layout` alias.
 *
 * @param baseClass A Layout base class, see `createLayoutReactBase`
 */
export const createRendererLayoutSingle = (
	baseClass: ProvidableConstructor<LayoutReact<RendererLayoutSingleAlias, RendererLayoutSingleArea>>,
): ProvidableConstructor<Renderer<RendererLayoutSingleAlias>> =>
	class RendererLayoutSingle extends baseClass {
		declare public readonly aliasMap: { layout: Renderable<RendererLayoutSingleComponentProps["layout"]> };
		declare public readonly areas: Manager<Area<RendererLayoutSingleAlias>, RendererLayoutSingleArea>;
		declare public readonly getProps: () => EnDjinnComponentProps<RendererLayoutSingleComponentProps>;

		declare public readonly getSnapshot: () => { layout: RendererLayoutSingleComponentProps["layout"] };

		public override readonly renderContent = () => <RendererLayoutSingleComponent {...this.getProps()} />;

		public override setUpAreas(): void {
			super.setUpAreas();
			const providerArea = this.sysArgs.providers[ProviderName.AREA];
			const addressArea = this.translateAddressProvider({ provider: ProviderName.AREA });
			this.areas.addSafe({
				uid: LAYOUT_SINGLE_AREA_MAIN,
				item: providerArea.provide({ dto: {}, ...addressArea }),
			});
		}
	};
