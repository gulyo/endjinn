import type { Alias } from "../structure";
import type { WatcherDto } from "../engine";

/**
 * Data Transfer Object for a Renderer
 */
export type RendererDto<TAlias extends Alias = Alias> = WatcherDto<TAlias>;
