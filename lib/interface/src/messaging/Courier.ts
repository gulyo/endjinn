import type { Transmitter } from "./Transmitter";
import type { MessageDto } from "./MessageDto";
import type { CourierDto } from "./CourierDto";
import type { Interceptor } from "./Interceptor";
import type { InterceptorDto } from "./InterceptorDto";
import type { Observable, Source } from "../communication";
import type { CommandDto } from "../control";
import type { AddressProvider } from "../injection";

/**
 * The logic lives outside the Engine, a Courier transmits Messages from the Engine to the logic.
 */
export interface Courier extends Source<MessageDto> {
	/**
	 * Creates an Interceptor from `dto` (`ProviderName.INTERCEPTOR` Provider) and appends it to the end of the chain.
	 * Needs the Courier's `sysArgs`. Called by the `CREATE_INTERCEPTOR` Processor.
	 * @param dto DTO of the Interceptor, addressing its constructor by `key` / `domain`.
	 * @returns The new Interceptor.
	 */
	addInterceptor(dto: InterceptorDto): Interceptor;

	/**
	 * Optional return channel: the Commands the logic on the other end of the channel sent back.
	 *
	 * When a Courier provides it, the Engine subscribes to it as the Courier is added (`Engine.addCourier`) and feeds
	 * every emitted batch to its Instructor. It is available once the Courier has its `sysArgs` (a Courier typically
	 * creates it from a `Source` Provider there).
	 */
	readonly commands?: Observable<CommandDto[]>;

	/**
	 * Disposes and removes every Interceptor of the chain whose DTO matches `address`: the `key` must be equal, the
	 * `domain` only when `address` gives one. Called by the `DELETE_INTERCEPTOR` Processor.
	 * @param address Provider address of the Interceptors to be deleted.
	 * @returns The number of deleted Interceptors.
	 */
	deleteInterceptors(address: AddressProvider): number;

	readonly dto: CourierDto;

	/**
	 * Optional outbound Interceptor chain, built from `dto.interceptors` and changed by `addInterceptor` /
	 * `deleteInterceptors`. The Engine runs it before calling `transmit`:
	 * `transmit` receives the Messages the last Interceptor returned. Absent or empty: every Message reaches `transmit`
	 * unchanged.
	 */
	readonly interceptors?: readonly Interceptor[];

	/**
	 * Transmits a Message over the channel the Courier implements.
	 * Transmission is not guaranteed by design - a Courier may decide dropping specific Messages.
	 *
	 * The Courier concept is similar to Processors.
	 * Multiple Couriers can be registered to the Engine.
	 * Couriers may filter messages.
	 * The point in having multiple Couriers is different Messages might need to reach different logics.
	 *
	 * E.g.: Debugging should log all Messages
	 */
	readonly transmit: Transmitter;
}
