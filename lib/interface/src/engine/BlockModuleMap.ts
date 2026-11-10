import type { AddressModule } from "../stateManagement";

export type BlockModuleMap<TBlockLabel extends string> = {
	[label in TBlockLabel]: AddressModule;
};
