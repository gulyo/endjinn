import { type Processor, type ProvidableLibrary, ProviderName, type ProviderRegisterArg } from "@endjinn/interface";
import { ProvidersNotSetError } from "@endjinn/dependency-injection";
import { addressProviderIdentical } from "@endjinn/util";
import { KeyProcessor } from "../enumerable";
import {
	ProcessorAssignRendererToArea,
	ProcessorCreateCourier,
	ProcessorCreateInterceptor,
	ProcessorCreateRenderable,
	ProcessorCreateRenderer,
	ProcessorCreateTrigger,
	ProcessorDebug,
	ProcessorDeleteCourier,
	ProcessorDeleteInterceptor,
	ProcessorDeleteRenderable,
	ProcessorDeleteRenderer,
	ProcessorPurgeRenderer,
	ProcessorDeleteTrigger,
	ProcessorPurgeTrigger,
	ProcessorRequestStructure,
	ProcessorUpdateRenderable,
} from "../control";

export const registerProcessorsConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const { domain, providers, addressProviderOverride } = args;

	if (!providers) {
		throw new ProvidersNotSetError();
	}

	const providerProcessor = providers[ProviderName.PROCESSOR];
	const override = addressProviderOverride ?? addressProviderIdentical;

	const processors: ProviderRegisterArg<Processor>[] = [
		{
			key: KeyProcessor.DEBUG,
			constructorFn: ProcessorDebug,
		},
		{
			key: KeyProcessor.CREATE_RENDERABLE,
			constructorFn: ProcessorCreateRenderable,
		},
		{
			key: KeyProcessor.CREATE_RENDERER,
			constructorFn: ProcessorCreateRenderer,
		},
		{
			key: KeyProcessor.ASSIGN_RENDERER_TO_AREA,
			constructorFn: ProcessorAssignRendererToArea,
		},
		{
			key: KeyProcessor.CREATE_TRIGGER,
			constructorFn: ProcessorCreateTrigger,
		},
		{
			key: KeyProcessor.DELETE_RENDERABLE,
			constructorFn: ProcessorDeleteRenderable,
		},
		{
			key: KeyProcessor.DELETE_RENDERER,
			constructorFn: ProcessorDeleteRenderer,
		},
		{
			key: KeyProcessor.PURGE_RENDERER,
			constructorFn: ProcessorPurgeRenderer,
		},
		{
			key: KeyProcessor.DELETE_TRIGGER,
			constructorFn: ProcessorDeleteTrigger,
		},
		{
			key: KeyProcessor.PURGE_TRIGGER,
			constructorFn: ProcessorPurgeTrigger,
		},
		{
			key: KeyProcessor.CREATE_COURIER,
			constructorFn: ProcessorCreateCourier,
		},
		{
			key: KeyProcessor.DELETE_COURIER,
			constructorFn: ProcessorDeleteCourier,
		},
		{
			key: KeyProcessor.CREATE_INTERCEPTOR,
			constructorFn: ProcessorCreateInterceptor,
		},
		{
			key: KeyProcessor.DELETE_INTERCEPTOR,
			constructorFn: ProcessorDeleteInterceptor,
		},
		{
			key: KeyProcessor.REQUEST_STRUCTURE,
			constructorFn: ProcessorRequestStructure,
		},
		{
			key: KeyProcessor.UPDATE_RENDERABLE,
			constructorFn: ProcessorUpdateRenderable,
		},
	] as const;

	processors.forEach(({ key, constructorFn }) => {
		const address = override({ address: { key, domain }, provider: ProviderName.PROCESSOR });
		providerProcessor.register({ ...address, constructorFn });
	});

	return args;
};
