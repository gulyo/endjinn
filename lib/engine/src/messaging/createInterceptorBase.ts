import type { Interceptor, InterceptorDto, MessageDto, ProvidableConstructor } from "@endjinn/interface";

/**
 * Creates an Interceptor constructor that extends the given base class.
 *
 * The class body relies on public `Providable` members only. The returned constructor is typed with the public
 * `Interceptor` contract. `intercept` passes every Message through unchanged: concrete Interceptors extend this class
 * and override it.
 */
export const createInterceptorBase = (baseClass: ProvidableConstructor): ProvidableConstructor<Interceptor> =>
	class InterceptorBase extends baseClass implements Interceptor {
		declare public readonly dto: InterceptorDto;

		public intercept(message: MessageDto): Promise<MessageDto[]> {
			return Promise.resolve([message]);
		}
	};
