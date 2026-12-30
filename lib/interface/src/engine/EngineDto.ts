import type { Instructor } from "./Instructor";
import type { Courier } from "../messaging";
import type { Manager } from "../structure";
import type { Renderable, Renderer } from "../render";
import type { ProvidableDto } from "../injection";
import type { Trigger } from "./Trigger";

/**
 * Data Transfer Object for Engine.
 *
 * `layouts` carries the serialized data of the registered Layouts; the Engine's items are
 * available in `itemContainer` and the registered Blocks in `blockContainer`.
 */
export interface EngineDto extends ProvidableDto {
	/**
	 * Couriers
	 */
	couriers: Manager<Courier>["dto"];

	instructor: Instructor["dto"];

	/**
	 * Renderable trees
	 */
	renderables: Manager<Renderable>["dto"];

	/**
	 * Renderer trees
	 */
	renderers: Manager<Renderer>["dto"];

	/**
	 * Trigger trees
	 */
	triggers: Manager<Trigger>["dto"];
}
