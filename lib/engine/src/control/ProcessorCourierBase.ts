import { ProcessorBase } from "./ProcessorBase";
import {
	type AddressProvider,
	type Alias,
	type CommandFrame,
	type Courier,
	type MessageFrame,
	MessageSystemWarningType,
	MessageType,
	type PUid,
} from "@endjinn/interface";
import { DEFAULT_RENDERER_WEIGHT, generatePUid } from "@endjinn/util";

/**
 * Common base of the Processors that address a Courier of the Engine by its alias: finds the Courier and transmits
 * the `SYSTEM_WARNING` Messages (`INVALID_ALIAS`, `INVALID_ADDRESS`) of the Courier and Interceptor Commands.
 */
export abstract class ProcessorCourierBase extends ProcessorBase {
	/**
	 * Returns the Courier registered under `alias`; warns with `INVALID_ALIAS` when there is none.
	 * @param command The Command addressing the Courier.
	 * @param alias Alias of the Courier.
	 */
	protected findCourier(command: CommandFrame, alias: Alias): Courier | undefined {
		const courier = this.sysArgs.engine?.couriers.get(alias);
		if (!courier) {
			this.warnInvalidAlias(command, alias);
		}
		return courier;
	}

	protected warnInvalidAddress(command: CommandFrame, address: AddressProvider): void {
		const engine = this.sysArgs.engine;
		void engine?.transmit({
			type: MessageType.SYSTEM_WARNING,
			warning: MessageSystemWarningType.INVALID_ADDRESS,
			payload: address,
			commandPUid: command.pUid,
			commandType: command.type,
			header: this.#header(engine.pUid),
		});
	}

	protected warnInvalidAlias(command: CommandFrame, alias: Alias): void {
		const engine = this.sysArgs.engine;
		void engine?.transmit({
			type: MessageType.SYSTEM_WARNING,
			warning: MessageSystemWarningType.INVALID_ALIAS,
			payload: alias,
			commandPUid: command.pUid,
			commandType: command.type,
			header: this.#header(engine.pUid),
		});
	}

	#header(engineId: PUid): MessageFrame["header"] {
		return {
			counter: 0,
			defaultWeight: DEFAULT_RENDERER_WEIGHT,
			engineId,
			pUid: generatePUid(),
			timestamp: Date.now(),
		};
	}
}
