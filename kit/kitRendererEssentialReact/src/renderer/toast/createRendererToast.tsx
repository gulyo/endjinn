import {
	type CommandUpdateRenderableDto,
	CommandType,
	type ProvidableConstructor,
	type Renderable,
	type Renderer,
	type SystemArgs,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import type { ModuleToast, ModuleToastUpdate } from "@endjinn/kit-module-essential";
import type { RendererToastProps } from "./RendererToastProps";
import type { RendererToastAlias } from "./RendererToastAlias";
import { RendererToastComponent } from "./RendererToastComponent";
import { ToastScheduler } from "./ToastScheduler";
import type { EnDjinnComponentProps, RendererReactBase } from "../../interface";

/**
 * Toast Renderer. Bound to a `ModuleToast` it also runs the Toasts (`ToastScheduler`): admits the waiting ones and
 * removes the expired ones. The scheduler is created when the Renderer gets its system arguments (it listens to the
 * Module's updates itself) and is disposed with the Renderer. The dismiss button issues an `UPDATE_RENDERABLE`
 * Command (`{ dismiss: id }`).
 */
export const createRendererToast = (
	baseClass: RendererReactBase<RendererToastAlias>,
): ProvidableConstructor<Renderer<RendererToastAlias>> =>
	class RendererToast extends baseClass {
		#scheduler?: ToastScheduler;

		declare public readonly aliasMap: { toast: Renderable<RendererToastProps["toast"]> };

		/**
		 * Issues an `UPDATE_RENDERABLE` Command that removes a Toast from the Toast Module.
		 * @param id the `id` of the Toast.
		 */
		public readonly dismiss = (id: string): void => {
			const path = this.dto.aliasMap?.toast;
			if (!path) {
				return;
			}
			this.instruct({
				...commandHeader(),
				type: CommandType.UPDATE_RENDERABLE,
				path,
				payload: { dismiss: id },
			} satisfies CommandUpdateRenderableDto<ModuleToastUpdate>);
		};

		declare public readonly getProps: () => EnDjinnComponentProps<RendererToastProps>;

		public override readonly getPropsExtra = () => ({ dismiss: this.dismiss });

		declare public readonly getSnapshot: () => { toast: RendererToastProps["toast"] };

		public override readonly renderContent = () => <RendererToastComponent {...this.getProps()} />;

		public override [Symbol.dispose]() {
			this.#scheduler?.dispose();
			super[Symbol.dispose]();
		}

		public override get sysArgs(): SystemArgs {
			return super.sysArgs;
		}

		public override set sysArgs(value: SystemArgs) {
			super.sysArgs = value;
			const module = this.aliasMap.toast as Partial<ModuleToast>;
			if (typeof module.admit === "function") {
				this.#scheduler = new ToastScheduler(module as ModuleToast);
				this.#scheduler.notify();
			}
		}
	};
