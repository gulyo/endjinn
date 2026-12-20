import type { MessageDto, Observable, ProvidableConstructor, Courier, Transmitter } from "@endjinn/interface";
import { withSource } from "@endjinn/dependency-injection";

/**
 * Creates a Courier constructor that extends the given base class.
 *
 * The class body relies on public `Providable` members only. The returned
 * constructor is typed with the public `Courier` contract, keeping the
 * anonymous class's protected members out of the declaration emit.
 *
 * `transmit` defaults to forwarding the Message to the Courier's own `Source` (`next`), so everything listening to
 * `observable` receives it. Concrete Couriers replace it with the function that sends Messages over their channel
 * (and may filter or drop Messages there).
 */
export const createCourierBase = (baseClass: ProvidableConstructor): ProvidableConstructor<Courier> =>
	class CourierBase extends withSource(baseClass) implements Courier {
		declare public readonly observable: Observable<MessageDto>;

		public readonly transmit: Transmitter = async (message) => {
			this.next(message);
			await Promise.resolve();
		};

		public override next(payload: MessageDto): void {
			super.next(payload);
		}
	};
