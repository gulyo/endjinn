import type { ProvidableDto } from "../injection";
import type { InterceptorDto } from "./InterceptorDto";
import type { Alias } from "../structure";

/**
 * Data Transfer Object of a Courier.
 */
export interface CourierDto extends ProvidableDto {
	/**
	 * The uid of the Courier in the Engine's Courier Manager: the handle Commands address the Courier by. Set by the
	 * `CREATE_COURIER` Command; a Courier added without one is registered under its `pUid`.
	 */
	alias?: Alias;

	/**
	 * The initial outbound Interceptor chain of the Courier, in execution order. Omitted or empty: Messages reach
	 * `transmit` unchanged. At run time, `CREATE_INTERCEPTOR` / `DELETE_INTERCEPTOR` Commands change the live chain
	 * (`Courier.interceptors`); this list is not updated.
	 */
	interceptors?: InterceptorDto[];
}
