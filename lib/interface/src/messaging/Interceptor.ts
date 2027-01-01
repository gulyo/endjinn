import type { MessageDto } from "./MessageDto";
import type { InterceptorDto } from "./InterceptorDto";
import type { Providable } from "../injection";

/**
 * A step of a Courier's outbound chain: it sees every Message before the Courier transmits it.
 *
 * An Interceptor may pass a Message through unchanged, enrich it, drop it, or add extra Messages around it, which makes
 * it the place for optional, per-Courier features (e.g. sending the Engine structure to a logic that needs it) without
 * making every Courier or the Engine core more complex.
 *
 * The Engine runs the chain of each Courier separately, in the order of `Courier.interceptors`: the Messages one
 * Interceptor returns are the input of the next one. The Engine is reachable through `sysArgs.engine`.
 *
 * Interceptors only see outbound Messages; Commands coming back through `Courier.commands` are not intercepted.
 */
export interface Interceptor extends Providable {
	readonly dto: InterceptorDto;

	/**
	 * Transforms one outbound Message into the Messages the Courier should transmit instead.
	 *
	 * @param message The Message on its way to the Courier.
	 * @returns An empty array drops the Message, `[message]` passes it through, more items add extra Messages (in
	 * transmission order).
	 */
	intercept(message: MessageDto): Promise<MessageDto[]>;
}
