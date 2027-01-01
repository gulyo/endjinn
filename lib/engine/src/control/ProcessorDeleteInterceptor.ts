import { ProcessorCourierBase } from "./ProcessorCourierBase";
import { type CommandDto, CommandType } from "@endjinn/interface";

/**
 * Disposes the Interceptors matching the `address` of a `DELETE_INTERCEPTOR` Command in the outbound chain of the
 * Courier registered under `courier`.
 *
 * An unknown alias warns with `MessageSystemWarningType.INVALID_ALIAS` (payload: the alias); an address matching no
 * Interceptor of the chain warns with `MessageSystemWarningType.INVALID_ADDRESS` (payload: the address).
 */
export class ProcessorDeleteInterceptor extends ProcessorCourierBase {
	public process(command: CommandDto): boolean {
		if (command.type !== CommandType.DELETE_INTERCEPTOR) {
			return false;
		}

		const courier = this.findCourier(command, command.courier);
		if (!courier) {
			return false;
		}

		if (courier.deleteInterceptors(command.address) === 0) {
			this.warnInvalidAddress(command, command.address);
			return false;
		}
		return true;
	}
}
