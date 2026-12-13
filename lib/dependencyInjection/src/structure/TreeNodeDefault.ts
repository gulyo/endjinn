import { type Alias, type PathTree, type TreeNode } from "@endjinn/interface";
import { ProvidableBase } from "../providable";

export class TreeNodeDefault extends ProvidableBase implements TreeNode {
	protected readonly children: Map<Alias, TreeNode> = new Map();
	declare public readonly dto: TreeNode["dto"];
	protected readonly name: Alias;

	protected readonly path: PathTree;

	public constructor(dto: TreeNode["dto"]) {
		super(dto);
		this.path = dto.path;
		this.name = this.path.at(-1) ?? "";
	}

	public addNode(node: TreeNode): void {
		const uid = node.dto.path[0];
		this.children.set(uid, node);
	}

	public getAbsolute(path: PathTree): TreeNode | undefined {
		return this.getRelative(path.slice(path.length - this.path.length) as PathTree);
	}

	public getNode(uid: Alias): TreeNode | undefined {
		return uid === this.name ? this : undefined;
	}

	public getRelative(path: PathTree): TreeNode | undefined {
		if (path[0] !== this.name) {
			return undefined;
		}
		if (path.length === 1) {
			return this;
		}
		return this.children.get(path[1])?.getRelative(path.slice(1) as PathTree);
	}
}
