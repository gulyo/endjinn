import type { CommandDto, PUid } from "@endjinn/interface";
import type { BridgeSource } from "../enumerable";

/**
 * A `window` message posted by the DevTools extension (on behalf of its panel) to the page: Commands for an Engine.
 */
export interface BridgeMessagePanel {
	/**
	 * The Commands to instruct. Only the types in `BRIDGE_ALLOWED_COMMAND_TYPES` are accepted.
	 */
	commands: CommandDto[];
	/**
	 * `pUid` of the addressed Engine; absent: every Engine of the page.
	 */
	engine?: PUid;
	source: BridgeSource.PANEL;
}
