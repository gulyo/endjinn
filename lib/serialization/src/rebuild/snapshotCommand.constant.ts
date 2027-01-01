import { CommandType, ProviderName } from "@endjinn/interface";

/**
 * The create Command of a Renderable, by the `providerName` of its Dto. Any other Provider gets `CREATE_RENDERABLE`.
 */
export const RENDERABLE_COMMAND_TYPE: Partial<
	Record<ProviderName, CommandType.CREATE_BLOCK | CommandType.CREATE_MODULE>
> = {
	[ProviderName.BLOCK]: CommandType.CREATE_BLOCK,
	[ProviderName.MODULE]: CommandType.CREATE_MODULE,
};
