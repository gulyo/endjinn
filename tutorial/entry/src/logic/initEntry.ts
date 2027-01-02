import {
	ProvidersNotSetError,
	registerProvidableConstructors as registerProvidableConstructorsDI,
} from "@endjinn/dependency-injection";
import { registerProvidableConstructors as registerProvidableConstructorsSource } from "@endjinn/communication-rxjs";
import { registerProvidableConstructors as registerProvidableConstructorsRedux } from "@endjinn/state-redux";
import { registerProvidableConstructors as registerProvidableConstructorsDesign } from "@endjinn/design";
import {
	KeyCourierDevtools,
	registerProvidableConstructors as registerProvidableConstructorsDevtools,
} from "@endjinn/devtools";
import {
	getDefaultProcessorList,
	KeyCourier,
	KeyInterceptor,
	registerProvidableConstructors as registerProvidableConstructorsEngine,
} from "@endjinn/engine";
import type { LibraryArgs } from "@endjinn/kit-renderer-essential-react";
import { registerProvidableConstructors as registerProvidableConstructorsRendererReact } from "@endjinn/kit-renderer-essential-react";
import { type CommandCreateCourierDto, CommandType, ProviderName } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { COURIER_ALIAS_DEBUG, COURIER_ALIAS_DEVTOOLS, COURIER_ALIAS_DIRECT } from "./courier.constant";
import { rendererSelectorFn } from "./rendererSelectorFn";

export const initEntry = () => {
	const args = registerProvidableConstructorsDI({});
	if (!args.providers) {
		throw new ProvidersNotSetError();
	}
	const providers = args.providers;

	registerProvidableConstructorsDesign(args);

	registerProvidableConstructorsSource(args);
	registerProvidableConstructorsRedux({ ...args, libraryArgs: { name: "@tutorial/entry" } });
	registerProvidableConstructorsEngine(args);
	registerProvidableConstructorsDevtools(args);
	registerProvidableConstructorsRendererReact({ ...args, libraryArgs: { rendererSelectorFn } satisfies LibraryArgs });

	const engine = providers[ProviderName.ENGINE].provide({
		dto: {
			instructor: { processorContainer: getDefaultProcessorList({ debug: true }) },
			couriers: {},
			renderables: {},
			renderers: {},
			triggers: {},
		},
	});
	engine.instruct([
		{
			...commandHeader(),
			type: CommandType.CREATE_COURIER,
			dto: { alias: COURIER_ALIAS_DEBUG, key: KeyCourier.DEBUG },
		} satisfies CommandCreateCourierDto,
		{
			...commandHeader(),
			type: CommandType.CREATE_COURIER,
			dto: { alias: COURIER_ALIAS_DIRECT, key: KeyCourier.DIRECT },
		} satisfies CommandCreateCourierDto,
		{
			...commandHeader(),
			type: CommandType.CREATE_COURIER,
			dto: {
				alias: COURIER_ALIAS_DEVTOOLS,
				key: KeyCourierDevtools.DEVTOOLS,
				interceptors: [{ key: KeyInterceptor.STRUCTURE }],
			},
		} satisfies CommandCreateCourierDto,
	]);

	return engine;
};
