import { type Alias, type PathTree, type TreeNode } from "@endjinn/interface";
import { ProvidableBase } from "../providable";

export class TreeNodeDefault extends ProvidableBase implements TreeNode {
	#parent?: TreeNodeDefault;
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
		const uid = node.dto.path.at(-1);
		if (uid === undefined) {
			return;
		}
		this.children.set(uid, node);
		if (node instanceof TreeNodeDefault) {
			node.#parent = this;
		}
	}

	public getAbsolute(path: PathTree): TreeNode | undefined {
		return this.getRelative(path.slice(this.path.length - 1) as PathTree);
	}

	public getNode(uid: Alias): TreeNode | undefined {
		return this.children.get(uid);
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

	/**
	 * Disposes the whole sub-tree (children first, depth first) before disposing the node itself, then removes the node
	 * from the children of its parent: a disposed node is no longer reachable by its path.
	 * The children are snapshotted and detached first, so dispose handlers reaching back into the tree are harmless.
	 */
	public override [Symbol.dispose](): void {
		const children = Array.from(this.children.values());
		this.children.clear();
		children.forEach((child) => {
			child[Symbol.dispose]();
		});
		super[Symbol.dispose]();
		if (this.#parent) {
			this.#parent.#detach(this);
			this.#parent = undefined;
		}
	}

	public [Symbol.iterator](): IterableIterator<[Alias, TreeNode]> {
		return this.children[Symbol.iterator]();
	}

	#detach(child: TreeNodeDefault): void {
		if (this.children.get(child.name) === child) {
			this.children.delete(child.name);
		}
	}
}
