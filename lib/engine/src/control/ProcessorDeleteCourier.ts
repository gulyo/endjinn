import { ProcessorCourierBase } from "./ProcessorCourierBase";
import { type CommandDto, CommandType } from "@endjinn/interface";

/**
 * Disposes the Courier registered under the `alias` of a `DELETE_COURIER` Command.
 *
 * Disposing handles the rest: the Courier leaves the Courier Manager, its Command subscription ends and its
 * Interceptors are disposed. An unknown alias deletes nothing and warns (`MessageSystemWarningType.INVALID_ALIAS`).
 */
export class ProcessorDeleteCourier extends ProcessorCourierBase {
	public process(command: CommandDto): boolean {
		if (command.type !== CommandType.DELETE_COURIER) {
			return false;
		}

		const courier = this.findCourier(command, command.alias);
		if (!courier) {
			return false;
		}

		courier[Symbol.dispose]();
		return true;
	}
}
