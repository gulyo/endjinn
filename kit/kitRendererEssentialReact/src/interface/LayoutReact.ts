import type { RendererReact } from "./RendererReact";
import type { Alias, Layout } from "@endjinn/interface";

export interface LayoutReact<TAlias extends Alias = Alias, TArea extends Alias = Alias>
	extends RendererReact<TAlias>, Layout<TAlias, TArea> {}
