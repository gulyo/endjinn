import type { ModuleToastCorner } from "./ModuleToastCorner";
import type { ModuleToastItem } from "./ModuleToastItem";

/**
 * State of the Toasts. The whole state lives in the payload: the Renderer keeps nothing but its timers.
 */
export interface ModuleToastPayload {
	/**
	 * Corner of the container the stack is anchored to. The Renderer defaults to `"bottomRight"`.
	 */
	corner?: ModuleToastCorner;
	/**
	 * Milliseconds a Toast stays visible when it has no `timeout` of its own. The Renderer defaults to 5000.
	 */
	defaultTimeout?: number;
	/**
	 * The maximum number of Toasts visible at once. The Module defaults to 2.
	 */
	maxVisible?: number;
	/**
	 * Toasts that arrived but are not visible yet, in order of arrival. A Renderer admits them one by one as room
	 * frees up (`ModuleToast.admit`). Absent means empty.
	 */
	queue?: ModuleToastItem[];
	/**
	 * Toasts currently shown, in order of arrival (the oldest first). Absent means empty.
	 */
	visible?: ModuleToastItem[];
}
