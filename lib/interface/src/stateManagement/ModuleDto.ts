import type { ProvidableTaggedDto } from "../injection";
import type { NamedDto } from "../structure";

/**
 * Standard structure of serializing Modules.
 *
 * The type parameter keeps the declared content type exactly (e.g. a state slice interface).
 */
export type ModuleDto<TContent extends object = object> = ProvidableTaggedDto &
	NamedDto & {
		content: TContent;
	};
