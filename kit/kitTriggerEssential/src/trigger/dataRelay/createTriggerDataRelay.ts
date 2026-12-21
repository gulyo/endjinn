import {
	type MessageDataDto,
	MessageType,
	type ProvidableConstructor,
	type Renderable,
	type Trigger,
} from "@endjinn/interface";
import { Counter, DEFAULT_RENDERER_WEIGHT, generatePUid } from "@endjinn/util";

/**
 * Creates the `TriggerDataRelay` constructor that extends the given (default) Trigger class.
 *
 * Whenever a watched Renderable changes, it sends a `MessageType.DATA` Message through `Engine.transmit`. The Message
 * carries every assigned Renderable by alias: its DTO extended with the current `data` as `content`, because the DTO
 * alone describes the Renderable, not its current state.
 *
 * Messages are numbered by a counter of the Trigger instance.
 */
export const createTriggerDataRelay = (baseClass: ProvidableConstructor<Trigger>): ProvidableConstructor<Trigger> =>
	class TriggerDataRelay extends baseClass implements Trigger {
		readonly #counter = new Counter();
		declare public readonly dto: Trigger["dto"];

		public override readonly onActivateAction = (): void => {
			const engine = this.sysArgs.engine;
			if (!engine) {
				return;
			}
			const renderables: MessageDataDto["renderables"] = {};
			Object.entries<Renderable>(this.aliasMap).forEach(([alias, renderable]) => {
				renderables[alias] = { ...renderable.dto, content: renderable.data } as MessageDataDto["renderables"][string];
			});
			const message: MessageDataDto = {
				type: MessageType.DATA,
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
