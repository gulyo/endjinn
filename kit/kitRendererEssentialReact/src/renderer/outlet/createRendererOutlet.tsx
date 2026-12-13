import { type ProvidableConstructor, type Renderable, type Renderer } from "@endjinn/interface";
import type { RendererOutletComponentProps } from "./RendererOutletComponentProps";
import { RendererOutletComponent } from "./RendererOutletComponent";
import type { EnDjinnComponentProps } from "../../interface";
import { createRendererReactBase } from "../default";
import { RendererSelectorFnNotSetInDomainArgsError } from "../../error";

export const createRendererOutlet = (baseClass: ProvidableConstructor<Renderer>): ProvidableConstructor<Renderer> =>
	class RendererOutlet extends createRendererReactBase(baseClass) {
		declare public aliasMap: { outlet: Renderable<RendererOutletComponentProps> };
		declare public readonly getProps: () => EnDjinnComponentProps<RendererOutletComponentProps>;

		public override readonly getPropsExtra = () => ({ rendererSelectorFn: this.domainArgs?.rendererSelectorFn });

		public override readonly render = () => {
			const props = this.getProps();
			const { useRendererSelector, rendererSelectorFn } = props;
			if (useRendererSelector && !rendererSelectorFn) {
				throw new RendererSelectorFnNotSetInDomainArgsError();
			}
			return <RendererOutletComponent {...props} />;
		};
	};
