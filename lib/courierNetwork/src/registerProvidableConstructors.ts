import { type Courier, type ProvidableLibrary, ProviderName, type ProviderRegisterArg } from "@endjinn/interface";
import { ProvidableBase, ProvidersNotSetError } from "@endjinn/dependency-injection";
import { addressProviderIdentical } from "@endjinn/util";
import { KeyCourierNetwork } from "./enumerable";
import { createCourierHttp } from "./http";
import { createCourierSse, createCourierStream } from "./stream";

export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const { domain, providers, addressProviderOverride } = args;

	if (!providers) {
		throw new ProvidersNotSetError();
	}

	const override = addressProviderOverride ?? addressProviderIdentical;
	const couriers: ProviderRegisterArg<Courier>[] = [
		{ key: KeyCourierNetwork.HTTP, constructorFn: createCourierHttp(ProvidableBase) },
		{ key: KeyCourierNetwork.SSE, constructorFn: createCourierSse(ProvidableBase) },
		{ key: KeyCourierNetwork.STREAM, constructorFn: createCourierStream(ProvidableBase) },
	];

	couriers.forEach(({ key, constructorFn }) => {
		const address = override({ address: { key, domain }, provider: ProviderName.COURIER });
		providers[ProviderName.COURIER].register({ ...address, constructorFn });
	});

	return args;
};
