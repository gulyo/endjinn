import { type DTO_TYPE, type TreeNode, type TreeNodeDto, type PathTree } from "@endjinn/interface";
import { ProvidableBase } from "../providable";

export class TreeNodeDefault extends ProvidableBase implements TreeNode {
	protected readonly children: Map<string, TreeNode> = new Map();
	declare [DTO_TYPE]: TreeNodeDto;
	protected readonly name: string;

	protected readonly path: PathTree;

	public constructor(dto: TreeNode[typeof DTO_TYPE]) {
		super(dto);
		this.path = dto.path;
		this.name = this.path.at(-1) ?? "";
	}

	getByAbsolutePath(path: PathTree): TreeNode | undefined {
		return this.getByRelativePath(path.slice(Math.max(this.path.length - 1)));
	}

	getByName(name: string): TreeNode | undefined {
		return name === this.name ? this : undefined;
	}

	getByRelativePath(path: PathTree): TreeNode | undefined {
		if (path.length === 1) {
			return path[0] === this.name ? this : undefined;
		}
		return this.children.get(path[1])?.getByRelativePath(path.slice(1));
	}
}
