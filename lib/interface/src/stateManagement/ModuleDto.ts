import type { RenderableDto } from "../render";

/**
 * Standard structure of serializing Modules.
 *
 * The type parameter keeps the declared content type exactly (e.g. a state slice interface).
 */
export interface ModuleDto<TContent = unknown> extends RenderableDto {
	content: TContent;
}
