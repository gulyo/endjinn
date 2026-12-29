import type { ProvidableDto } from "@endjinn/interface";

/**
 * Settings of the network Couriers.
 */
export interface CourierNetworkDto extends ProvidableDto {
	/**
	 * Extra request headers (e.g. `Authorization`).
	 */
	headers?: Record<string, string>;
	/**
	 * The endpoint every Message is POSTed to.
	 */
	url: string;
}
