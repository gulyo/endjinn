import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import type { InterceptorDto } from "../messaging";
import type { Alias } from "../structure";

/**
 * Creates an Interceptor from its DTO (addressed in the `ProviderName.INTERCEPTOR` Provider by `dto.key` /
 * `dto.domain`) and appends it to the end of the outbound chain of the Courier registered under `courier`.
 */
export interface CommandCreateInterceptorDto extends CommandFrame {
	/**
	 * Alias of the Courier whose chain receives the Interceptor
	 */
	courier: Alias;
	dto: InterceptorDto;
	type: CommandType.CREATE_INTERCEPTOR;
}
