import type { Alias } from "@endjinn/interface";
import type { createRendererReactBase } from "../renderer";

export type RendererReactBase<TAlias extends Alias = Alias> = ReturnType<typeof createRendererReactBase<TAlias>>;
