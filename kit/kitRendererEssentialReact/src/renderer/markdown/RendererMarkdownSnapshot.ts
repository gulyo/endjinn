import type { Snapshot } from "../../interface";
import type { RendererMarkdownAlias } from "./RendererMarkdownAlias";
import type { ModuleMarkdownPayload } from "@endjinn/kit-module-essential";

export interface RendererMarkdownSnapshot extends Snapshot<RendererMarkdownAlias> {
	markdown: ModuleMarkdownPayload;
}
