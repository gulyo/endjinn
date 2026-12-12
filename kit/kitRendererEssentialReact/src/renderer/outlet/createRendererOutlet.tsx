import { LifeCycleEventType, type ProvidableConstructor, type Renderable, type Renderer } from "@endjinn/interface";
import type { RendererOutletComponentProps } from "./RendererOutletComponentProps";
import { RendererOutletComponent } from "./RendererOutletComponent";
import { filter } from "rxjs";

export const createRendererOutlet = (baseClass: ProvidableConstructor<Renderer>): ProvidableConstructor<Renderer> =>
	class RendererOutlet extends baseClass {
		#snapshot: RendererOutletComponentProps = {};
		declare public aliasMap: { outlet: Renderable<RendererOutletComponentProps> };

		public override readonly getSnapshot = (): RendererOutletComponentProps => this.#snapshot;

		public override readonly render = () => (
			<RendererOutletComponent
				getSnapshot={this.getSnapshot}
				observable={this.observable.pipe(filter(({ type }) => type === LifeCycleEventType.UPDATED))}
				{...this.getSnapshot()}
				id={this.pUid}
			/>
		);

		public override readonly updateSnapshot = () => {
			this.#snapshot = this.aliasMap.outlet.data;
		};
	};
