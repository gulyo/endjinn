import { ProcessorCourierBase } from "./ProcessorCourierBase";
import { type CommandDto, CommandType, ProviderName } from "@endjinn/interface";

/**
 * Creates a Courier from a `CREATE_COURIER` Command (with the Interceptor chain of its DTO) and adds it to the Engine
 * under `dto.alias`.
 *
 * When the alias is already taken, nothing is created and a `SYSTEM_WARNING` Message
 * (`MessageSystemWarningType.INVALID_ALIAS`, payload: the alias) is transmitted through the Engine.
 */
export class ProcessorCreateCourier extends ProcessorCourierBase {
	public process(command: CommandDto): boolean {
		if (command.type !== CommandType.CREATE_COURIER) {
			return false;
		}

		const engine = this.sysArgs.engine;
		if (!engine) {
			return false;
		}
		if (engine.couriers.get(command.dto.alias)) {
			this.warnInvalidAlias(command, command.dto.alias);
			return false;
		}

		const address = this.translateAddressProvider({
			address: { domain: command.dto.domain, key: command.dto.key },
			provider: ProviderName.COURIER,
		});
		engine.addCourier(this.sysArgs.providers[ProviderName.COURIER].provide({ ...address, dto: command.dto }));
		return true;
	}
}
