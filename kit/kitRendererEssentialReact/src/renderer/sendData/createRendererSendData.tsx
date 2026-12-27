import {
	type MessageDataDto,
	MessageType,
	type ProvidableConstructor,
	type Renderable,
	type Renderer,
} from "@endjinn/interface";
import { Counter, DEFAULT_RENDERER_WEIGHT, generatePUid } from "@endjinn/util";
import type { RendererSendDataProps } from "./RendererSendDataProps";
import type { RendererSendDataAlias } from "./RendererSendDataAlias";
import { RendererSendDataComponent } from "./RendererSendDataComponent";
import type { EnDjinnComponentProps, RendererReactBase } from "../../interface";

export const createRendererSendData = (
	baseClass: RendererReactBase<RendererSendDataAlias>,
): ProvidableConstructor<Renderer<RendererSendDataAlias>> =>
	class RendererSendData extends baseClass {
		readonly #counter = new Counter();
		declare public readonly aliasMap: { sendData: Renderable<RendererSendDataProps["sendData"]> };
		declare public readonly getProps: () => EnDjinnComponentProps<RendererSendDataProps>;

		public override readonly getPropsExtra = () => ({ send: this.send });

		declare public readonly getSnapshot: () => { sendData: RendererSendDataProps["sendData"] };

		public override readonly renderContent = () => <RendererSendDataComponent {...this.getProps()} />;

		/**
		 * Transmits a `MessageType.DATA` Message through `Engine.transmit`. It carries every Renderable bound to this
		 * Renderer except the `sendData` one, by alias: its DTO extended with the current `data` as `content`. The
		 * `action` of the `sendData` payload, when set, becomes the `action` of the Message. Messages are numbered by a
		 * counter of the Renderer instance.
		 */
		public readonly send = (): void => {
			const engine = this.sysArgs.engine;
			if (!engine) {
				return;
			}
			const renderables: MessageDataDto["renderables"] = {};
			Object.entries<Renderable>(this.aliasMap)
				.filter(([alias]) => alias !== "sendData")
				.forEach(([alias, renderable]) => {
					renderables[alias] = { ...renderable.dto, content: renderable.data } as MessageDataDto["renderables"][string];
				});
			const action = this.aliasMap.sendData.data.action;
			const message: MessageDataDto = {
				type: MessageType.DATA,
				...(action === undefined ? {} : { action }),
				header: {
					counter: this.#counter.next(),
					defaultWeight: DEFAULT_RENDERER_WEIGHT,
					engineId: engine.pUid,
					pUid: generatePUid(),
					timestamp: Date.now(),
				},
				renderables,
			};
			void engine.transmit(message);
		};
	};
