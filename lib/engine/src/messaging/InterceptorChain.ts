import type { Courier, Interceptor, MessageDto } from "@endjinn/interface";
import { logger } from "@endjinn/util";

/**
 * Runs the outbound Interceptor chain of a Courier and transmits the result through it.
 *
 * Stateless: one instance serves every Courier of an Engine. Interceptors run in order, each one on every Message the
 * previous one returned; the resulting Messages are transmitted one after the other, in order. A failing Interceptor
 * is logged and skipped: the Message it received is passed on unchanged, so a broken enrichment never blocks the
 * channel.
 */
export class InterceptorChain {
	/**
	 * Runs `interceptors` on `message` without transmitting anything.
	 * @param interceptors The chain, in execution order.
	 * @param message The outbound Message.
	 * @returns The Messages the last Interceptor returned (`[message]` for an empty chain).
	 */
	public async run(interceptors: readonly Interceptor[], message: MessageDto): Promise<MessageDto[]> {
		let messages = [message];
		for (const interceptor of interceptors) {
			const next: MessageDto[] = [];
			for (const item of messages) {
				next.push(...(await this.#intercept(interceptor, item)));
			}
			messages = next;
		}
		return messages;
	}

	/**
	 * Runs the chain of `courier` on `message` and transmits the resulting Messages through `courier`.
	 * @param courier The Courier whose `interceptors` run and whose `transmit` receives the result.
	 * @param message The outbound Message.
	 */
	public async transmit(courier: Courier, message: MessageDto): Promise<void> {
		const messages = await this.run(courier.interceptors ?? [], message);
		for (const item of messages) {
			await courier.transmit(item);
		}
	}

	async #intercept(interceptor: Interceptor, message: MessageDto): Promise<MessageDto[]> {
		try {
			return await interceptor.intercept(message);
		} catch (error) {
			logger.error("InterceptorChain: Interceptor failed, the Message passes unchanged", error);
			return [message];
		}
	}
}
