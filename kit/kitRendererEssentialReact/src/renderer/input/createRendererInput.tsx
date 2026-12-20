import {
	type CommandUpdateRenderableDto,
	CommandType,
	type Primitive,
	type ProvidableConstructor,
	type Renderable,
	type Renderer,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import type { ModuleInputPayload } from "@endjinn/kit-module-essential";
import type { RendererInputProps } from "./RendererInputProps";
import type { RendererInputAlias } from "./RendererInputAlias";
import { RendererInputComponent } from "./RendererInputComponent";
import type { EnDjinnComponentProps, RendererReactBase } from "../../interface";

export const createRendererInput = (
	baseClass: RendererReactBase<RendererInputAlias>,
): ProvidableConstructor<Renderer<RendererInputAlias>> =>
	class RendererInput extends baseClass {
		declare public readonly aliasMap: { input: Renderable<RendererInputProps["input"]> };
		/**
		 * Issues an `UPDATE_RENDERABLE` Command that sets `primitive` in the payload of the input Module.
		 * @param primitive the new value of the input.
		 */
		public readonly changeValue = (primitive: Primitive): void => {
			const path = this.dto.aliasMap?.input;
			if (!path) {
				return;
			}
			this.instruct({
				...commandHeader(),
				type: CommandType.UPDATE_RENDERABLE,
				path,
				payload: { primitive },
			} satisfies CommandUpdateRenderableDto<ModuleInputPayload>);
		};
		declare public readonly getProps: () => EnDjinnComponentProps<RendererInputProps>;

		public override readonly getPropsExtra = () => ({ changeValue: this.changeValue });

		declare public readonly getSnapshot: () => { input: RendererInputProps["input"] };

		public override readonly renderContent = () => <RendererInputComponent {...this.getProps()} />;
	};
