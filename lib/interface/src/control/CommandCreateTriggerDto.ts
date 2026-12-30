import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import type { Alias } from "../structure";
import type { Trigger } from "../engine";

/**
 * Creates a Trigger instance in the Trigger forest of the Engine
 */
export interface CommandCreateTriggerDto<TAlias extends Alias = Alias> extends CommandFrame {
	dto: Trigger<TAlias>["dto"];
	type: CommandType.CREATE_TRIGGER;
}
