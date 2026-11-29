import { type Processor, type ProvidableLibrary, ProviderName, type ProviderRegisterArg } from "@endjinn/interface";
import { addressProviderIdentical, resolveProvider } from "@endjinn/dependency-injection";
import { KeyProcessor } from "../enumerable";
import { ProcessorCreateBucket } from "../control/ProcessorCreateBucket";

export const registerProcessorsConstructors: ProvidableLibrary["registerProvidableConstructors"] = ({
	domain,
	providers,
	addressProviderOverride,
}) => {
	const providerProcessor = resolveProvider<Processor>({
		containerProvider: providers,
		providerName: ProviderName.PROCESSOR,
	});
	const override = addressProviderOverride ?? addressProviderIdentical;

	const processors: ProviderRegisterArg<Processor>[] = [
		{
			key: KeyProcessor.CREATE_BUCKET,
			generatorFn: (dto) => new ProcessorCreateBucket(dto),
		},
	] as const;

	processors.forEach(({ key, generatorFn }) => {
		const address = override({ address: { key, domain }, provider: ProviderName.PROCESSOR });
		providerProcessor.register({ ...address, generatorFn });
	});
};
