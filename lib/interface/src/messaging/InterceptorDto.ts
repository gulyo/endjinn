import type { ProvidableDto } from "../injection";

/**
 * Data Transfer Object of an Interceptor.
 *
 * Its `key` / `domain` address the Interceptor constructor in the `ProviderName.INTERCEPTOR` Provider, so a Courier can
 * rebuild its Interceptor chain from its own DTO.
 */
export type InterceptorDto = ProvidableDto;
