import { ProcessorCourierBase } from "./ProcessorCourierBase";
import { type CommandDto, CommandType } from "@endjinn/interface";

/**
 * Creates an Interceptor from a `CREATE_INTERCEPTOR` Command and appends it to the outbound chain of the Courier
 * registered under `courier`. An unknown alias creates nothing and warns (`MessageSystemWarningType.INVALID_ALIAS`).
 */
export class ProcessorCreateInterceptor extends ProcessorCourierBase {
	public process(command: CommandDto): boolean {
		if (command.type !== CommandType.CREATE_INTERCEPTOR) {
			return false;
		}

		const courier = this.findCourier(command, command.courier);
		if (!courier) {
			return false;
		}

		courier.addInterceptor(command.dto);
		return true;
	}
}
