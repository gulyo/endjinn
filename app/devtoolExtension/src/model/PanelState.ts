import type { EngineEntry } from "./EngineEntry";
import type { SelectedNode } from "./SelectedNode";
import type { ViewTab } from "../enumerable";

/**
 * The whole, immutable state of the panel: a new object after every change (`PanelStore`).
 */
export interface PanelState {
	/**
	 * The known Engines by `pUid`, in order of their first Message.
	 */
	readonly engines: ReadonlyMap<string, EngineEntry>;
	readonly selectedEngine?: string;
	readonly selectedNode?: SelectedNode;
	/**
	 * Whether the Message log shows the payload of each Message.
	 */
	readonly showPayload: boolean;
	readonly view: ViewTab;
}
