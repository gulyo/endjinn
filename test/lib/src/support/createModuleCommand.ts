import { type CommandCreateModuleDto, CommandType, ProviderName } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";

/**
 * A `CREATE_MODULE` Command for the Module at `path` with the given `content`.
 */
export const createModuleCommand = (path: string[], content: object = {}): CommandCreateModuleDto => ({
	...commandHeader(),
	type: CommandType.CREATE_MODULE,
	dto: { path: path as [string, ...string[]], content, providerName: ProviderName.MODULE },
});
