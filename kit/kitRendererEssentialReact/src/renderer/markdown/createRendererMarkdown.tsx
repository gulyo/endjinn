import { type ProvidableConstructor, type Renderable, type Renderer, type SystemArgs } from "@endjinn/interface";
import type { ModuleMarkdown } from "@endjinn/kit-module-essential";
import type { RendererMarkdownProps } from "./RendererMarkdownProps";
import type { RendererMarkdownAlias } from "./RendererMarkdownAlias";
import { RendererMarkdownComponent } from "./RendererMarkdownComponent";
import { MarkdownChunkDrainer } from "./MarkdownChunkDrainer";
import type { EnDjinnComponentProps, RendererReactBase } from "../../interface";

/**
 * Markdown Renderer. Bound to a `ModuleMarkdown` it also runs the typing loop of streamed text
 * (`MarkdownChunkDrainer`); bound to any other Module (e.g. a `ModulePrimitive`) it just displays the text.
 * The drainer is created when the Renderer gets its system arguments (it listens to the Module's updates itself) and
 * is disposed with the Renderer.
 */
export const createRendererMarkdown = (
	baseClass: RendererReactBase<RendererMarkdownAlias>,
): ProvidableConstructor<Renderer<RendererMarkdownAlias>> =>
	class RendererMarkdown extends baseClass {
		#drainer?: MarkdownChunkDrainer;

		declare public readonly aliasMap: { markdown: Renderable<RendererMarkdownProps["markdown"]> };
		declare public readonly getProps: () => EnDjinnComponentProps<RendererMarkdownProps>;

		declare public readonly getSnapshot: () => { markdown: RendererMarkdownProps["markdown"] };

		public override readonly renderContent = () => <RendererMarkdownComponent {...this.getProps()} />;

		public override [Symbol.dispose]() {
			this.#drainer?.dispose();
			super[Symbol.dispose]();
		}

		public override get sysArgs(): SystemArgs {
			return super.sysArgs;
		}

		public override set sysArgs(value: SystemArgs) {
			super.sysArgs = value;
			const module = this.aliasMap.markdown as Partial<ModuleMarkdown>;
			if (typeof module.commitChunk === "function") {
				this.#drainer = new MarkdownChunkDrainer(module as ModuleMarkdown);
				this.#drainer.notify();
			}
		}
	};
