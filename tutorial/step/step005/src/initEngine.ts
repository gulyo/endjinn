import {
	ProvidersNotSetError,
	registerProvidableConstructors as registerProvidableConstructorsDI,
} from "@endjinn/dependency-injection";
import { registerProvidableConstructors as registerProvidableConstructorsSource } from "@endjinn/communication-rxjs";
import {
	type CourierNetworkDto,
	KeyCourierNetwork,
	registerProvidableConstructors as registerProvidableConstructorsCourierNetwork,
} from "@endjinn/courier-network";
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
import { registerProvidableConstructors as registerProvidableConstructorsModuleEssential } from "@endjinn/kit-module-essential";
import {
	type LibraryArgs,
	registerProvidableConstructors as registerProvidableConstructorsRendererReact,
} from "@endjinn/kit-renderer-essential-react";
import { type CommandCreateCourierDto, CommandType, type Engine, ProviderName } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import {
	COURIER_ALIAS_BACK,
	COURIER_ALIAS_DEBUG,
	COURIER_ALIAS_DEVTOOLS,
	COURIER_ALIAS_DIRECT,
} from "./courier.constant";
import { BACK_ENDPOINT } from "./back.constant";

/**
 * Creates the Engine, with every library of this step registered. Besides the `DEBUG` and `DIRECT` Couriers it gets an
 * HTTP Courier that POSTs every Message to `back005`, and the DevTools Courier (with the structure Interceptor) that
 * connects the Engine to the EnDjinn DevTools extension.
 * @param engine When set, it is returned immediately and unchanged (the very same instance).
 */
export const initEngine = (engine?: Engine): Engine => {
	if (engine) {
		return engine;
	}

	const args = registerProvidableConstructorsDI({});
	if (!args.providers) {
		throw new ProvidersNotSetError();
	}
	const providers = args.providers;

	registerProvidableConstructorsDesign(args);

	registerProvidableConstructorsSource(args);
	registerProvidableConstructorsRedux({ ...args, libraryArgs: { name: "@tutorial/step005" } });
	registerProvidableConstructorsModuleEssential(args);
	registerProvidableConstructorsEngine(args);
	registerProvidableConstructorsCourierNetwork(args);
	registerProvidableConstructorsDevtools(args);
	registerProvidableConstructorsRendererReact({ ...args, libraryArgs: {} satisfies LibraryArgs });

	const created = providers[ProviderName.ENGINE].provide({
		dto: {
			instructor: { processorContainer: getDefaultProcessorList({ debug: true }) },
			couriers: {},
			renderables: {},
			renderers: {},
			triggers: {},
		},
	});
	const createBack: CommandCreateCourierDto<CourierNetworkDto> = {
		...commandHeader(),
		type: CommandType.CREATE_COURIER,
		dto: { alias: COURIER_ALIAS_BACK, key: KeyCourierNetwork.HTTP, url: BACK_ENDPOINT },
	};
	created.instruct([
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
		createBack,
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

	return created;
};
