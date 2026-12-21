import {
	type Area,
	type Manager,
	type ProvidableConstructor,
	ProviderName,
	type Renderable,
	type Renderer,
} from "@endjinn/interface";
import type { RendererLayoutDualAlias } from "./RendererLayoutDualAlias";
import type { RendererLayoutDualArea } from "./RendererLayoutDualArea";
import type { RendererLayoutDualComponentProps } from "./RendererLayoutDualComponentProps";
import { RendererLayoutDualComponent } from "./RendererLayoutDualComponent";
import { LAYOUT_DUAL_AREAS } from "./layoutDual.constant";
import type { EnDjinnComponentProps, LayoutReact } from "../../interface";

/**
 * Layout with two Areas, "primary" and "secondary", shown next to each other in the golden ratio (the primary one is
 * the wider); the optional `stacked` flag of the Module payload puts the secondary one below instead. Configured by one `ModuleLayout` Module bound to the `layout` alias.
 *
 * @param baseClass A Layout base class, see `createLayoutReactBase`
 */
export const createRendererLayoutDual = (
	baseClass: ProvidableConstructor<LayoutReact<RendererLayoutDualAlias, RendererLayoutDualArea>>,
): ProvidableConstructor<Renderer<RendererLayoutDualAlias>> =>
	class RendererLayoutDual extends baseClass {
		declare public readonly aliasMap: { layout: Renderable<RendererLayoutDualComponentProps["layout"]> };
		declare public readonly areas: Manager<Area<RendererLayoutDualAlias>, RendererLayoutDualArea>;
		declare public readonly getProps: () => EnDjinnComponentProps<RendererLayoutDualComponentProps>;

		declare public readonly getSnapshot: () => { layout: RendererLayoutDualComponentProps["layout"] };

		public override readonly renderContent = () => <RendererLayoutDualComponent {...this.getProps()} />;

		public override setUpAreas(): void {
			super.setUpAreas();
			const providerArea = this.sysArgs.providers[ProviderName.AREA];
			const addressArea = this.translateAddressProvider({ provider: ProviderName.AREA });
			LAYOUT_DUAL_AREAS.forEach((uid) => {
				this.areas.addSafe({ uid, item: providerArea.provide({ dto: {}, ...addressArea }) });
			});
		}
	};
