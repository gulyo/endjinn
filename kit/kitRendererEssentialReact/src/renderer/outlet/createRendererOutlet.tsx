import {
	type Alias,
	type CommandUpdateRenderableDto,
	CommandType,
	type ProvidableConstructor,
	type Renderable,
	type Renderer,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import type { ModuleOutletPayload } from "@endjinn/kit-module-essential";
import { createOutletDeleteCommands } from "./createOutletDeleteCommands";
import type { RendererOutletComponentProps } from "./RendererOutletComponentProps";
import { RendererOutletComponent } from "./RendererOutletComponent";
import type { EnDjinnComponentProps, RendererReactBase } from "../../interface";
import { RendererSelectorFnNotSetInDomainArgsError } from "../../error";

type Keys = "outlet";

export const createRendererOutlet = (baseClass: RendererReactBase<Keys>): ProvidableConstructor<Renderer<Keys>> =>
	class RendererOutlet extends baseClass {
		declare public readonly aliasMap: { outlet: Renderable<RendererOutletComponentProps> };
		/**
		 * Issues a `PURGE_RENDERER` Command for the Renderer with the given alias and an `UPDATE_RENDERABLE` Command that
		 * removes it from the outlet Module. Does nothing when the Renderer cannot be found.
		 * @param alias alias of the Renderer to delete.
		 */
		public readonly deleteRenderer = (alias: Alias): void => {
			const outletPath = this.dto.aliasMap?.outlet;
			const { outlet, rendererSelectorFn } = this.getProps();
			const child = outlet.useRendererSelector && rendererSelectorFn ? rendererSelectorFn(alias) : this.getNode(alias);
			const rendererPath = child?.dto.path;
			if (!outletPath || !rendererPath) {
				return;
			}
			this.instruct(createOutletDeleteCommands({ alias, outlet, outletPath, rendererPath }));
		};
		declare public readonly getProps: () => EnDjinnComponentProps<RendererOutletComponentProps>;

		public override readonly getPropsExtra = () => ({
			deleteRenderer: this.deleteRenderer,
			rendererSelectorFn: this.domainArgs?.rendererSelectorFn,
			selectRenderer: this.selectRenderer,
		});

		declare public readonly getSnapshot: () => { outlet: RendererOutletComponentProps["outlet"] };

		public override readonly renderContent = () => {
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

		/**
		 * Issues an `UPDATE_RENDERABLE` Command that sets `activeRenderer` in the payload of the outlet Module.
		 * @param alias alias of the Renderer to activate.
		 */
		public readonly selectRenderer = (alias: Alias): void => {
			const path = this.dto.aliasMap?.outlet;
			if (!path) {
				return;
			}
			this.instruct({
				...commandHeader(),
				type: CommandType.UPDATE_RENDERABLE,
				path,
				payload: { activeRenderer: alias },
			} satisfies CommandUpdateRenderableDto<ModuleOutletPayload>);
		};
	};
