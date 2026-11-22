import { type DTO_TYPE, type PathTree, type TreeNode } from "@endjinn/interface";
import { ProvidableBase } from "../providable";

export class TreeNodeDefault extends ProvidableBase implements TreeNode {
	protected readonly children: Map<string, TreeNode> = new Map();
	declare public readonly [DTO_TYPE]: TreeNode[typeof DTO_TYPE];
	protected readonly name: string;

	protected readonly path: PathTree;

	public constructor(dto: TreeNode[typeof DTO_TYPE]) {
		super(dto);
		this.path = dto.path;
		this.name = this.path.at(-1) ?? "";
	}

	public getAbsolute(path: PathTree): TreeNode | undefined {
		return this.getRelative(path.slice(Math.max(this.path.length - 1)));
	}

	public getNode(name: string): TreeNode | undefined {
		return name === this.name ? this : undefined;
	}

	public getRelative(path: PathTree): TreeNode | undefined {
		if (path.length === 1) {
			return path[0] === this.name ? this : undefined;
		}
		return this.children.get(path[1])?.getRelative(path.slice(1));
	}
}
