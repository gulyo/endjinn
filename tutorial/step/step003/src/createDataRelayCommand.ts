import { type AliasPathMap, type CommandCreateTriggerDto, CommandType, type PathTree } from "@endjinn/interface";
import { KeyTriggerEssential } from "@endjinn/kit-trigger-essential";
import { commandHeader } from "@endjinn/util";
import { INPUT_DEMO_ENTRIES } from "./inputDemo.constant";

/**
 * Command that creates the demo `dataRelay` Trigger: it watches the `ModuleInput` of every demo input and sends their
 * current state through the Couriers of the Engine whenever one of them changes. The Modules must be created before
 * the Command is processed.
 */
export const createDataRelayCommand = (): CommandCreateTriggerDto => {
	const aliasMap: AliasPathMap = Object.fromEntries(INPUT_DEMO_ENTRIES.map(({ name }) => [name, [name] as PathTree]));
	return {
		...commandHeader(),
		type: CommandType.CREATE_TRIGGER,
		dto: { path: ["dataRelay"], key: KeyTriggerEssential.DATA_RELAY, aliasMap },
	};
};
