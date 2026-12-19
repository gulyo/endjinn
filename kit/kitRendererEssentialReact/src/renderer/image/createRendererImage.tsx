import { type ProvidableConstructor, type Renderable, type Renderer } from "@endjinn/interface";
import type { RendererImageProps } from "./RendererImageProps";
import type { RendererImageAlias } from "./RendererImageAlias";
import { RendererImageComponent } from "./RendererImageComponent";
import type { EnDjinnComponentProps, RendererReactBase } from "../../interface";

export const createRendererImage = (
	baseClass: RendererReactBase<RendererImageAlias>,
): ProvidableConstructor<Renderer<RendererImageAlias>> =>
	class RendererImage extends baseClass {
		declare public readonly aliasMap: { image: Renderable<RendererImageProps["image"]> };
		declare public readonly getProps: () => EnDjinnComponentProps<RendererImageProps>;

		declare public readonly getSnapshot: () => { image: RendererImageProps["image"] };

		public override readonly renderContent = () => <RendererImageComponent {...this.getProps()} />;
	};
