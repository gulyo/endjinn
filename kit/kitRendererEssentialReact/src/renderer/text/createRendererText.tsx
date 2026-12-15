import { type ProvidableConstructor, type Renderable, type Renderer } from "@endjinn/interface";
import type { RendererTextProps } from "./RendererTextProps";
import type { RendererTextAlias } from "./RendererTextAlias";
import { RendererTextComponent } from "./RendererTextComponent";
import type { EnDjinnComponentProps } from "../../interface";
import { createRendererReactBase } from "../default";

export const createRendererText = (
	baseClass: ProvidableConstructor<Renderer<RendererTextAlias>>,
): ProvidableConstructor<Renderer<RendererTextAlias>> =>
	class RendererText extends createRendererReactBase(baseClass) {
		declare public readonly aliasMap: { text: Renderable<RendererTextProps["text"]> };
		declare public readonly getProps: () => EnDjinnComponentProps<RendererTextProps>;

		declare public readonly getSnapshot: () => { text: RendererTextProps["text"] };

		public override readonly render = () => <RendererTextComponent {...this.getProps()} />;
	};
