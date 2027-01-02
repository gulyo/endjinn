import type { CommandDto, CommandType, PUid } from "@endjinn/interface";
import { BRIDGE_ALLOWED_COMMAND_TYPES } from "./bridge.constant";
import type { BridgeMessagePanel } from "./BridgeMessagePanel";
import { BridgeSource } from "../enumerable";

/**
 * Turns raw bridge data into the Commands an Engine may instruct.
 *
 * Accepted: a `BridgeMessagePanel` addressed to the given Engine (or to every Engine). Of its Commands only the types
 * in `BRIDGE_ALLOWED_COMMAND_TYPES` are kept. Anything else (other `postMessage` traffic of the page, page messages,
 * malformed data) yields `undefined`.
 */
export class PanelRequestReader {
	/**
	 * @param data The raw data of an incoming `window` message.
	 * @param engine `pUid` of the Engine reading the request.
	 * @returns The accepted Commands, or `undefined` when none is left.
	 */
	public read(data: unknown, engine: PUid | undefined): CommandDto[] | undefined {
		if (!this.#isPanelMessage(data) || (data.engine !== undefined && data.engine !== engine)) {
			return undefined;
		}
		const commands = data.commands.filter((command) => this.#isAllowed(command));
		return commands.length > 0 ? commands : undefined;
	}

	#isAllowed(command: unknown): command is CommandDto {
		if (typeof command !== "object" || command === null) {
			return false;
		}
		const { type } = command as { type?: unknown };
		return BRIDGE_ALLOWED_COMMAND_TYPES.has(type as CommandType);
	}

	#isPanelMessage(data: unknown): data is BridgeMessagePanel {
		if (typeof data !== "object" || data === null) {
			return false;
		}
		const { commands, source } = data as Partial<BridgeMessagePanel>;
		return source === BridgeSource.PANEL && Array.isArray(commands);
	}
}
