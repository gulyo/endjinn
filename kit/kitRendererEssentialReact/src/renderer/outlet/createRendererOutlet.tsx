import type { ProvidableConstructor, Renderable, Renderer } from "@endjinn/interface";
import type { RendererOutletComponentProps } from "./RendererOutletComponentProps";
import { RendererOutletComponent } from "./RendererOutletComponent";

export const createRendererOutlet = (baseClass: ProvidableConstructor<Renderer>): ProvidableConstructor<Renderer> =>
	class RendererOutlet extends baseClass {
		#snapshot: RendererOutletComponentProps = {};
		declare public aliasMap: { outlet: Renderable<RendererOutletComponentProps> };

		public override readonly render = () => <RendererOutletComponent {...this.getSnapshot()} id={this.pUid} />;

		public override getSnapshot(): RendererOutletComponentProps {
			return this.#snapshot;
		}

		public override updateSnapshot() {
			this.#snapshot = this.aliasMap.outlet.data;
		}
	};
