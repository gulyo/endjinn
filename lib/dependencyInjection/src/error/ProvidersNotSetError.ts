import { ErrorBase } from "@endjinn/util";

/**
 * Thrown by a `registerProvidableConstructors` implementation when it relies on the
 * `providers` member of its args, but that member is absent.
 *
 * `providers` is optional on `RegisterProvidableConstructorsArgs` so that a bootstrap
 * library (e.g. `@endjinn/dependency-injection`) can create it and hand it on down the
 * chain. Any library that registers into the providers must guard against it being
 * missing and throw this error.
 */
export class ProvidersNotSetError extends ErrorBase {}
