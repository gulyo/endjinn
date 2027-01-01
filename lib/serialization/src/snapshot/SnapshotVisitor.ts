import type { DataTransferObject, TreeNode } from "@endjinn/interface";
import type { SnapshotLevel } from "./SnapshotLevel";
import type { TreeVisitor } from "../traversal";

/**
 * A {@link TreeVisitor} that appends the flat snapshot of every visited node to one shared, parent-first list.
 */
export class SnapshotVisitor<TDto extends DataTransferObject> {
	public readonly visit: TreeVisitor<TDto[]> = (node: TreeNode, list: TDto[]) => {
		const dto = this.level === "structure" ? node.structure() : node.serialize();
		list.push(dto as TDto);
		return list;
	};

	public constructor(private readonly level: SnapshotLevel) {}
}
