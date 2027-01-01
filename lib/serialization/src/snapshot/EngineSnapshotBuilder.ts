import type {
	Engine,
	EngineSnapshotDto,
	Manager,
	RenderableDto,
	RendererDto,
	TreeNode,
	WatcherDto,
	DataTransferObject,
	Providable,
} from "@endjinn/interface";
import { SnapshotVisitor } from "./SnapshotVisitor";
import type { SnapshotLevel } from "./SnapshotLevel";
import { TreeTraversal } from "../traversal";

/**
 * Builds the {@link EngineSnapshotDto} of an Engine: every tree of the Renderable, Renderer and Trigger Managers as a
 * flat, parent-first list. Couriers and Processors are setup, not snapshot, so they are left out.
 */
export class EngineSnapshotBuilder {
	readonly #traversal = new TreeTraversal();

	public build(engine: Engine, level: SnapshotLevel): EngineSnapshotDto {
		return {
			pUid: engine.pUid,
			renderables: this.#collect<RenderableDto>(engine.renderables, level),
			renderers: this.#collect<RendererDto>(engine.renderers, level),
			triggers: this.#collect<WatcherDto>(engine.triggers, level),
		};
	}

	#collect<TDto extends DataTransferObject>(manager: Manager<Providable & TreeNode>, level: SnapshotLevel): TDto[] {
		const list: TDto[] = [];
		const visitor = new SnapshotVisitor<TDto>(level);
		for (const [, root] of manager) {
			this.#traversal.run(root, visitor.visit, list);
		}
		return list;
	}
}
