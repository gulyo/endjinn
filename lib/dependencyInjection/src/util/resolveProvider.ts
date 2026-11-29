import { type AllProviders, type Providable, type Provider, ProviderName } from "@endjinn/interface";

/**
 * Resolves a Provider by runtime name. The concrete item type is unknowable at compile time,
 * so we return the common denominator (see AllProvidersInner); callers refine via provide<TItem>().
 *
 * This is not the nicest solution, but as `providerName` is decided only in runtime,
 * the user of this code must be responsible for correctness.
 *
 * This function encapsulates the type checking bypass, so this should not spread in the codebase.
 */
interface ResolveProviderArgs {
	containerProvider: AllProviders;
	providerName: ProviderName;
}

export function resolveProvider<TItemOverride extends Providable = Providable>({
	containerProvider,
	providerName,
}: ResolveProviderArgs): Provider<TItemOverride> {
	return containerProvider[providerName] as unknown as Provider<TItemOverride>;
}
