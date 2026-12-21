import type { Snapshot } from "../../interface";
import type { RendererLayoutDualAlias } from "./RendererLayoutDualAlias";
import type { RendererLayoutDualArea } from "./RendererLayoutDualArea";
import type { ModuleLayoutPayload } from "@endjinn/kit-module-essential";

export interface RendererLayoutDualSnapshot extends Snapshot<RendererLayoutDualAlias> {
	layout: ModuleLayoutPayload<RendererLayoutDualArea> & {
		/**
		 * `true` puts the `secondary` Area below the `primary` one; the default (absent / `false`) places them next to
		 * each other (`primary` left, `secondary` right).
		 */
		stacked?: boolean;
	};
}
