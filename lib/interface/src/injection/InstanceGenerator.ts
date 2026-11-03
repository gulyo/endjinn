import type { Providable } from "./Providable";
import type { SystemArgs } from "./SystemArgs";
import type { DataTransferObject } from "../communication";

/**
 * Instance creator function for a Providable class.
 */
export interface InstanceGenerator<TItem extends Providable, TDto extends DataTransferObject | undefined = undefined> {
	(_: InstanceGeneratorArgs<TDto>): TItem;
}

interface InstanceGeneratorArgs<TDto extends DataTransferObject | undefined = undefined> {
	dto?: TDto;
	sysArgs: SystemArgs;
}
