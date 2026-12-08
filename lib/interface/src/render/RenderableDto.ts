import type { TreeNodeDto } from "../structure";
import { ProviderName } from "../enumerable";

/**
 * Data Transfer Object for Renderable instances
 */
export interface RenderableDto extends TreeNodeDto {
	/**
	 * Name of the Provider to create the instance with.
	 * (This is a must, because Renderable might be implemented by Providable-s from different Providers.)
	 */
	providerName: ProviderName;
}
