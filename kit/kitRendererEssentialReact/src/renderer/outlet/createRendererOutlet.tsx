import { type ProvidableConstructor, type Renderable, type Renderer } from "@endjinn/interface";
import type { RendererOutletComponentProps } from "./RendererOutletComponentProps";
import { RendererOutletComponent } from "./RendererOutletComponent";
import type { EnDjinnComponentProps } from "../../interface";
import { createRendererReactBase } from "../default";
import { RendererSelectorFnNotSetInDomainArgsError } from "../../error";

type Keys = "outlet";

export const createRendererOutlet = (
	baseClass: ProvidableConstructor<Renderer<Keys>>,
): ProvidableConstructor<Renderer<Keys>> =>
	class RendererOutlet extends createRendererReactBase(baseClass) {
		declare public readonly aliasMap: { outlet: Renderable<RendererOutletComponentProps> };
		declare public readonly getProps: () => EnDjinnComponentProps<RendererOutletComponentProps>;
		public override readonly getPropsExtra = () => ({ rendererSelectorFn: this.domainArgs?.rendererSelectorFn });

		declare public readonly getSnapshot: () => { outlet: RendererOutletComponentProps["outlet"] };

		public override readonly render = () => {
			const props = this.getProps();
			const {
				outlet: { useRendererSelector },
				rendererSelectorFn,
			} = props;
			if (useRendererSelector && !rendererSelectorFn) {
				throw new RendererSelectorFnNotSetInDomainArgsError();
			}
			return <RendererOutletComponent {...props} />;
		};
	};
