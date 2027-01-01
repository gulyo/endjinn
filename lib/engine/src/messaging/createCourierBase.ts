import {
	type AddressProvider,
	type Courier,
	type CourierDto,
	type Interceptor,
	type InterceptorDto,
	type MessageDto,
	type Observable,
	type ProvidableConstructor,
	ProviderName,
	type SystemArgs,
	type Transmitter,
} from "@endjinn/interface";
import { resolveProvider, withSource } from "@endjinn/dependency-injection";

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
 *
 * `interceptors` is built from `dto.interceptors` with the `ProviderName.INTERCEPTOR` Provider as the Courier receives
 * its `sysArgs`, and disposed with the Courier. The Provider is not touched when the DTO lists no Interceptors.
 * `addInterceptor` / `deleteInterceptors` change the live chain only; `dto.interceptors` stays the initial list.
 */
export const createCourierBase = (baseClass: ProvidableConstructor): ProvidableConstructor<Courier> =>
	class CourierBase extends withSource(baseClass) implements Courier {
		#interceptors: Interceptor[] = [];
		declare public readonly dto: CourierDto;
		declare public readonly observable: Observable<MessageDto>;

		public readonly transmit: Transmitter = async (message) => {
			this.next(message);
			await Promise.resolve();
		};

		public addInterceptor(dto: InterceptorDto): Interceptor {
			const interceptor = this.#provideInterceptor(dto);
			this.#interceptors.push(interceptor);
			return interceptor;
		}

		public deleteInterceptors(address: AddressProvider): number {
			const deleted = this.#interceptors.filter(({ dto }) => this.#matches(dto, address));
			this.#interceptors = this.#interceptors.filter((interceptor) => !deleted.includes(interceptor));
			deleted.forEach((interceptor) => {
				interceptor[Symbol.dispose]();
			});
			return deleted.length;
		}

		public get interceptors(): readonly Interceptor[] {
			return this.#interceptors;
		}

		public override next(payload: MessageDto): void {
			super.next(payload);
		}

		public override [Symbol.dispose](): void {
			this.#interceptors.splice(0).forEach((interceptor) => {
				interceptor[Symbol.dispose]();
			});
			super[Symbol.dispose]();
		}

		public override get sysArgs(): SystemArgs {
			return super.sysArgs;
		}

		public override set sysArgs(value: SystemArgs) {
			super.sysArgs = value;
			this.#interceptors = this.#provideInterceptors();
		}

		#matches(dto: InterceptorDto, address: AddressProvider): boolean {
			return dto.key === address.key && (address.domain === undefined || dto.domain === address.domain);
		}

		#provideInterceptor(dto: InterceptorDto): Interceptor {
			const provider = resolveProvider<Interceptor>({
				providerName: ProviderName.INTERCEPTOR,
				containerProvider: this.sysArgs.providers,
			});
			const address = this.translateAddressProvider({
				address: { domain: dto.domain, key: dto.key },
				provider: ProviderName.INTERCEPTOR,
			});
			return provider.provide({ ...address, dto });
		}

		#provideInterceptors(): Interceptor[] {
			return (this.dto.interceptors ?? []).map((dto) => this.#provideInterceptor(dto));
		}
	};
