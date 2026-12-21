import { type AliasPathMap, type Engine, type PathTree, ProviderName } from "@endjinn/interface";
import { KeyTriggerEssential } from "@endjinn/kit-trigger-essential";
import { INPUT_DEMO_ENTRIES } from "./inputDemo.constant";

/**
 * Creates the demo `dataRelay` Trigger: it watches the `ModuleInput` of every demo input and sends their current
 * state through the Couriers of the Engine whenever one of them changes. The Modules must exist already.
 * @param engine
 */
export const createDataRelay = (engine: Engine): void => {
	const aliasMap: AliasPathMap = Object.fromEntries(INPUT_DEMO_ENTRIES.map(({ name }) => [name, [name] as PathTree]));
	engine.sysArgs.providers[ProviderName.TRIGGER].provide({
		dto: { path: ["dataRelay"], aliasMap },
		key: KeyTriggerEssential.DATA_RELAY,
	});
};
