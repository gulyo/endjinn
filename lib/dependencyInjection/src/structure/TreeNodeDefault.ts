import type { TreeNodeAddNodeArgs } from "@endjinn/interface";
import { type DTO_TYPE, type PathTree, type Providable, type TreeNode } from "@endjinn/interface";
import { ProvidableBase } from "../providable";
import { UninitializedItemError } from "../error";

export class TreeNodeDefault<TItem extends Providable = Providable> extends ProvidableBase implements TreeNode<TItem> {
	protected _item?: TItem;
	protected readonly children: Map<string, TreeNode> = new Map();
	declare public readonly [DTO_TYPE]: TreeNode[typeof DTO_TYPE];
	protected readonly name: string;

	protected readonly path: PathTree;

	public constructor(dto: TreeNode[typeof DTO_TYPE]) {
		super(dto);
		this.path = dto.path;
		this.name = this.path.at(-1) ?? "";
	}

	public addNode({ uid, node }: TreeNodeAddNodeArgs): void {
		this.children.set(uid, node);
	}

	public getAbsolute(path: PathTree): TreeNode | undefined {
		return this.getRelative(path.slice(Math.max(this.path.length - 1)));
	}

	public getNode(uid: string): TreeNode | undefined {
		return uid === this.name ? this : undefined;
	}

	public getRelative(path: PathTree): TreeNode | undefined {
		if (path.length === 1) {
			return path[0] === this.name ? this : undefined;
		}
		return this.children.get(path[1])?.getRelative(path.slice(1));
	}

	public get item(): TItem {
		if (this._item === undefined) {
			throw new UninitializedItemError();
		}
		return this._item;
	}

	public set item(value: TItem) {
		this._item = value;
	}
}
