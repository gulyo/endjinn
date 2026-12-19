import type { AreaEntry } from "./AreaEntry";
import type { LifeCycleDto, Source } from "../communication";
import type { Alias } from "../structure";
import type { Renderer } from "./Renderer";

/**
 * An Area is a special group of Renderers to help localized rendering.
 * The Renderers inside an Area are ordered by `weight`.
 *
 * An Area is a Source: it emits a `LifeCycleEventType.UPDATED` event whenever its entries change (`setEntry`,
 * `deleteEntry`, or a contained Renderer being disposed), so the owning Layout can refresh itself.
 */
export interface Area<TAlias extends Alias = Alias> extends Source<LifeCycleDto>, Iterable<Renderer<TAlias>> {
	/**
	 * Removes a Renderer from the Area
	 * @param alias
	 */
	deleteEntry(alias: TAlias): void;

	/**
	 * Gets a Renderer by Alias
	 * @param alias
	 */
	getRenderer(alias: TAlias): Renderer;

	/**
	 * Adds or updates a Renderer to the Area
	 * @param args
	 */
	setEntry(args: AreaEntry<TAlias>): void;
}
