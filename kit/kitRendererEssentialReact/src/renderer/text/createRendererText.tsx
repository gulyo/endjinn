import { type ProvidableConstructor, type Renderable, type Renderer } from "@endjinn/interface";
import type { RendererTextProps } from "./RendererTextProps";
import type { RendererTextAlias } from "./RendererTextAlias";
import { RendererTextComponent } from "./RendererTextComponent";
import type { EnDjinnComponentProps, RendererReactBase } from "../../interface";

export const createRendererText = (
	baseClass: RendererReactBase<RendererTextAlias>,
): ProvidableConstructor<Renderer<RendererTextAlias>> =>
	class RendererText extends baseClass {
		declare public readonly aliasMap: { text: Renderable<RendererTextProps["text"]> };
		declare public readonly getProps: () => EnDjinnComponentProps<RendererTextProps>;

		declare public readonly getSnapshot: () => { text: RendererTextProps["text"] };

		public override readonly renderContent = () => <RendererTextComponent {...this.getProps()} />;
	};
