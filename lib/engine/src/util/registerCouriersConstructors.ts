import { type Courier, type ProvidableLibrary, ProviderName, type ProviderRegisterArg } from "@endjinn/interface";
import { ProvidableBase, ProvidersNotSetError } from "@endjinn/dependency-injection";
import { addressProviderIdentical } from "@endjinn/util";
import { KeyCourier } from "../enumerable";
import { createCourierDebug, createCourierDirect } from "../messaging";

export const registerCouriersConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const { domain, providers, addressProviderOverride } = args;

	if (!providers) {
		throw new ProvidersNotSetError();
	}

	const providerCourier = providers[ProviderName.COURIER];
	const override = addressProviderOverride ?? addressProviderIdentical;

	const couriers: ProviderRegisterArg<Courier>[] = [
		{
			key: KeyCourier.DEBUG,
			constructorFn: createCourierDebug(ProvidableBase),
		},
		{
			key: KeyCourier.DIRECT,
			constructorFn: createCourierDirect(ProvidableBase),
		},
	] as const;

	couriers.forEach(({ key, constructorFn }) => {
		const address = override({ address: { key, domain }, provider: ProviderName.COURIER });
		providerCourier.register({ ...address, constructorFn });
	});

	return args;
};
