import type { CommandAskRendererBase } from "./CommandAskRendererBase";
import { AskRendererAction } from "../../enumerable";
import type { Alias } from "../../structure";

/**
 * Switches the active (sub-)Renderer inside a Renderer with optional Area selection
 */
export interface CommandAskRendererSwitchActiveDto extends CommandAskRendererBase {
	action: AskRendererAction.SWITCH_ACTIVE;
	/**
	 * Key of the Renderer in the Manager to be activated
	 */
	activeRenderer?: Alias;
	/**
	 * Area of the Renderer to be addressed
	 */
	area?: Alias;
}
