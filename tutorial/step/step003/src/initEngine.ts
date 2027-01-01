import {
	ProvidersNotSetError,
	registerProvidableConstructors as registerProvidableConstructorsDI,
} from "@endjinn/dependency-injection";
import { registerProvidableConstructors as registerProvidableConstructorsSource } from "@endjinn/communication-rxjs";
import { registerProvidableConstructors as registerProvidableConstructorsRedux } from "@endjinn/state-redux";
import { registerProvidableConstructors as registerProvidableConstructorsDesign } from "@endjinn/design";
import {
	getDefaultProcessorList,
	KeyCourier,
	registerProvidableConstructors as registerProvidableConstructorsEngine,
} from "@endjinn/engine";
import { registerProvidableConstructors as registerProvidableConstructorsModuleEssential } from "@endjinn/kit-module-essential";
import {
	type LibraryArgs,
	registerProvidableConstructors as registerProvidableConstructorsRendererReact,
} from "@endjinn/kit-renderer-essential-react";
import { registerProvidableConstructors as registerProvidableConstructorsTriggerEssential } from "@endjinn/kit-trigger-essential";
import { type CommandCreateCourierDto, CommandType, type Engine, ProviderName } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { COURIER_ALIAS_DEBUG, COURIER_ALIAS_DIRECT } from "./courier.constant";

/**
 * Creates the Engine, with every library of step 003 registered.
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
	registerProvidableConstructorsRedux({ ...args, libraryArgs: { name: "@tutorial/step003" } });
	registerProvidableConstructorsModuleEssential(args);
	registerProvidableConstructorsEngine(args);
	registerProvidableConstructorsTriggerEssential(args);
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
	]);

	return created;
};
