import type { Module, ProvidableConstructor } from "@endjinn/interface";
import type { ModuleToast, ModuleToastItem, ModuleToastPayload, ModuleToastUpdate } from "../../interface";
import { TOAST_MAX_VISIBLE_DEFAULT } from "./toast.constant";
import { ToastQueue } from "./ToastQueue";

/**
 * Creates the Toast Module (implementing `ModuleToast`; typed as `Module`, like the other Module factories, so it
 * registers into the Module provider) on top of the registered default `Module` (whatever state management that is).
 *
 * `update` understands the extra `toast` (appends to `queue`) and `dismiss` (removes by `id`) properties; everything
 * else is handed to the base class unchanged. `admit` moves waiting Toasts into `visible`. Both read and write through
 * the base class in one synchronous step and keep no state of their own - the payload is the only state.
 */
export const createModuleToast = (baseClass: ProvidableConstructor<Module>): ProvidableConstructor<Module> =>
	class ModuleToastDefault extends baseClass implements ModuleToast {
		declare public readonly dto: ModuleToast["dto"];

		public admit(): ModuleToastItem[] {
			const { maxVisible = TOAST_MAX_VISIBLE_DEFAULT, queue, visible } = this.data;
			const { admitted, toasts } = new ToastQueue({ queue, visible }).admit(maxVisible);
			if (admitted.length === 0) {
				return admitted;
			}
			super.update(toasts.state);
			return admitted;
		}

		public override get data(): ModuleToastPayload {
			return super.data as ModuleToastPayload;
		}

		public override update(content: ModuleToastUpdate): void {
			const { dismiss, toast, ...rest } = content;
			if (dismiss === undefined && toast === undefined) {
				super.update(rest);
				return;
			}
			let toasts = new ToastQueue({ queue: rest.queue ?? this.data.queue, visible: rest.visible ?? this.data.visible });
			if (toast !== undefined) {
				toasts = toasts.push(toast);
			}
			if (dismiss !== undefined) {
				toasts = toasts.dismiss(dismiss);
			}
			super.update({ ...rest, ...toasts.state });
		}
	};
