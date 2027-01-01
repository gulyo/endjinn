import type { ProvidableDto } from "../injection";
import type { RenderableDto, RendererDto } from "../render";
import type { WatcherDto } from "./WatcherDto";

/**
 * Snapshot of an Engine, at the structure level (no payloads) or the full level (with payloads).
 *
 * Every list is flat and parent-first (pre-order), so the list order is also a valid replay (creation) order.
 * Couriers and Processors are setup, not snapshot, so they are not part of it.
 */
export interface EngineSnapshotDto extends ProvidableDto {
	/**
	 * Renderable nodes. Modules carry their `content` in a full snapshot only.
	 */
	renderables: RenderableDto[];

	/**
	 * Renderer nodes. Layouts carry their `areas`.
	 */
	renderers: RendererDto[];

	/**
	 * Trigger nodes
	 */
	triggers: WatcherDto[];
}
