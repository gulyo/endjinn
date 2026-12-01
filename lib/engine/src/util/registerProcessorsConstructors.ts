import { type Processor, type ProvidableLibrary, ProviderName, type ProviderRegisterArg } from "@endjinn/interface";
import { addressProviderIdentical } from "@endjinn/dependency-injection";
import { KeyProcessor } from "../enumerable";
import { ProcessorCreateBucket, ProcessorCreateModule, ProcessorDebug } from "../control";

export const registerProcessorsConstructors: ProvidableLibrary["registerProvidableConstructors"] = ({
	domain,
	providers,
	addressProviderOverride,
}) => {
	const providerProcessor = providers[ProviderName.PROCESSOR];
	const override = addressProviderOverride ?? addressProviderIdentical;

	const processors: ProviderRegisterArg<Processor>[] = [
		{
			key: KeyProcessor.CREATE_BUCKET,
			constructorFn: ProcessorCreateBucket,
		},
		{
			key: KeyProcessor.CREATE_MODULE,
			constructorFn: ProcessorCreateModule,
		},
		{
			key: KeyProcessor.DEBUG,
			constructorFn: ProcessorDebug,
		},
	] as const;

	processors.forEach(({ key, constructorFn }) => {
		const address = override({ address: { key, domain }, provider: ProviderName.PROCESSOR });
		providerProcessor.register({ ...address, constructorFn });
	});
};
