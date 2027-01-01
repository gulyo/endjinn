import type { ProvidableDto } from "../injection";
import type { InterceptorDto } from "./InterceptorDto";

/**
 * Data Transfer Object of a Courier.
 */
export interface CourierDto extends ProvidableDto {
	/**
	 * The outbound Interceptor chain of the Courier, in execution order. Omitted or empty: Messages reach `transmit`
	 * unchanged.
	 */
	interceptors?: InterceptorDto[];
}
