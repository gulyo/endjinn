import type { Module } from "@endjinn/interface";
import type { ModuleToastItem } from "./ModuleToastItem";
import type { ModuleToastPayload } from "./ModuleToastPayload";
import type { ModuleToastUpdate } from "./ModuleToastUpdate";

/**
 * A Module holding Toasts, the temporary messages shown to the user. A new Toast is added with `update({ toast })`
 * and waits in `queue`; a Renderer moves it to `visible` through `admit` as soon as there is room (`maxVisible`).
 * Both operations run synchronously on the current state, so they cannot lose each other's changes.
 */
export interface ModuleToast extends Module<ModuleToastPayload> {
	/**
	 * Moves Toasts from the front of `queue` to the end of `visible` until `maxVisible` is reached.
	 *
	 * @returns the admitted Toasts (empty when nothing was waiting or there was no room)
	 */
	admit(): ModuleToastItem[];

	readonly dto: Module<ModuleToastPayload>["dto"];

	update(content: ModuleToastUpdate): void;
}
