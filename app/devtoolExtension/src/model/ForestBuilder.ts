import type { Alias, TreeNodeDto } from "@endjinn/interface";
import type { TreeNodeView } from "./TreeNodeView";

/**
 * Turns a flat, parent-first node list of an `EngineSnapshotDto` into trees.
 *
 * A node is the child of the node whose path is its own path without the last item; a node without such a parent in
 * the list is a root.
 */
export class ForestBuilder {
	/**
	 * @param nodes The flat, parent-first list (e.g. `structure.renderables`).
	 * @returns The root nodes, children in list order.
	 */
	public build(nodes: readonly TreeNodeDto[]): TreeNodeView[] {
		const byId = new Map<string, TreeNodeView>();
		const roots: TreeNodeView[] = [];
		nodes.forEach((dto) => {
			const view: TreeNodeView = { alias: String(dto.path.at(-1)), children: [], dto, id: this.idOf(dto.path) };
			byId.set(view.id, view);
			const parent = byId.get(this.idOf(dto.path.slice(0, -1)));
			(parent ? parent.children : roots).push(view);
		});
		return roots;
	}

	/**
	 * @param path A node path.
	 * @returns The id of the node at `path`, unique within its forest.
	 */
	public idOf(path: readonly Alias[]): string {
		return JSON.stringify(path);
	}
}
