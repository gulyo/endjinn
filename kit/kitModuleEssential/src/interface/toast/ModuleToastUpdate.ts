import type { ModuleToastInput } from "./ModuleToastInput";
import type { ModuleToastPayload } from "./ModuleToastPayload";

/**
 * Content accepted by `ModuleToast.update` (and so by `UPDATE_RENDERABLE` Commands): any part of the payload, plus the
 * write-only `toast` and `dismiss`.
 */
export interface ModuleToastUpdate extends Partial<ModuleToastPayload> {
	/**
	 * `id` of the Toast to remove, wherever it is (visible or still waiting). An unknown `id` is ignored.
	 */
	dismiss?: string;
	/**
	 * A new Toast. The Module puts it at the end of `queue`, it does not touch `visible`.
	 */
	toast?: ModuleToastInput;
}
