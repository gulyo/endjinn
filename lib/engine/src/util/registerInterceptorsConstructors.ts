import { type Interceptor, type ProvidableLibrary, ProviderName, type ProviderRegisterArg } from "@endjinn/interface";
import { ProvidableBase, ProvidersNotSetError } from "@endjinn/dependency-injection";
import { addressProviderIdentical } from "@endjinn/util";
import { KeyInterceptor } from "../enumerable";
import { createInterceptorStructure } from "../messaging";

/**
 * Registers the Interceptors of the Engine library under `ProviderName.INTERCEPTOR`. Registering costs nothing: a
 * Courier only builds the Interceptors its `dto.interceptors` lists.
 */
export const registerInterceptorsConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const { domain, providers, addressProviderOverride } = args;

	if (!providers) {
		throw new ProvidersNotSetError();
	}

	const providerInterceptor = providers[ProviderName.INTERCEPTOR];
	const override = addressProviderOverride ?? addressProviderIdentical;

	const interceptors: ProviderRegisterArg<Interceptor>[] = [
		{
			key: KeyInterceptor.STRUCTURE,
			constructorFn: createInterceptorStructure(ProvidableBase),
		},
	] as const;

	interceptors.forEach(({ key, constructorFn }) => {
		const address = override({ address: { key, domain }, provider: ProviderName.INTERCEPTOR });
		providerInterceptor.register({ ...address, constructorFn });
	});

	return args;
};
