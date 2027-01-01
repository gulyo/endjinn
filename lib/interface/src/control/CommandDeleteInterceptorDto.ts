import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import type { AddressProvider } from "../injection";
import type { Alias } from "../structure";

/**
 * Deletes (disposes) every Interceptor of the outbound chain of the Courier registered under `courier` whose DTO
 * matches `address`: the `key` must be equal, the `domain` only when `address` gives one.
 */
export interface CommandDeleteInterceptorDto extends CommandFrame {
	/**
	 * Provider address of the Interceptors to be deleted
	 */
	address: AddressProvider;
	/**
	 * Alias of the Courier whose chain loses the Interceptors
	 */
	courier: Alias;
	type: CommandType.DELETE_INTERCEPTOR;
}
