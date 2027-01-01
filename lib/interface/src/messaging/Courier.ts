import type { Transmitter } from "./Transmitter";
import type { MessageDto } from "./MessageDto";
import type { CourierDto } from "./CourierDto";
import type { Interceptor } from "./Interceptor";
import type { Observable, Source } from "../communication";
import type { CommandDto } from "../control";

/**
 * The logic lives outside the Engine, a Courier transmits Messages from the Engine to the logic.
 */
export interface Courier extends Source<MessageDto> {
	/**
	 * Optional return channel: the Commands the logic on the other end of the channel sent back.
	 *
	 * When a Courier provides it, the Engine subscribes to it as the Courier is added (`Engine.addCourier`) and feeds
	 * every emitted batch to its Instructor. It is available once the Courier has its `sysArgs` (a Courier typically
	 * creates it from a `Source` Provider there).
	 */
	readonly commands?: Observable<CommandDto[]>;

	readonly dto: CourierDto;

	/**
	 * Optional outbound Interceptor chain, built from `dto.interceptors`. The Engine runs it before calling `transmit`:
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
