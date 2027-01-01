import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import type { CourierDto } from "../messaging";
import type { Alias } from "../structure";

/**
 * Creates a Courier from its DTO (addressed in the `ProviderName.COURIER` Provider by `dto.key` / `dto.domain`) and
 * adds it to the Engine under `dto.alias`. An Interceptor chain listed in `dto.interceptors` is built with it.
 *
 * Couriers are not structured: the alias is the only handle later Commands (`DELETE_COURIER`, `CREATE_INTERCEPTOR`,
 * `DELETE_INTERCEPTOR`) address the Courier by.
 *
 * @typeParam TDto DTO type of the concrete Courier (e.g. a network Courier's DTO with its `url`).
 */
export interface CommandCreateCourierDto<TDto extends CourierDto = CourierDto> extends CommandFrame {
	dto: TDto & { alias: Alias };
	type: CommandType.CREATE_COURIER;
}
