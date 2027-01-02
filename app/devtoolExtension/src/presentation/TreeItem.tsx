import type { ReactElement } from "react";
import styles from "./Tree.module.css";
import type { ForestName } from "../enumerable";
import type { SelectedNode, TreeNodeView } from "../model";

/**
 * A node of a structure tree with its sub-tree: the alias, a badge with the Provider name or key, the children.
 * @param props.node The node.
 * @param props.forest The forest of the node.
 * @param props.selectedId The id of the selected node of this forest, if any.
 * @param props.onSelect Selects a node.
 */
export function TreeItem({
	forest,
	node,
	onSelect,
	selectedId,
}: {
	forest: ForestName;
	node: TreeNodeView;
	onSelect: (node: SelectedNode) => void;
	selectedId?: string;
}): ReactElement {
	const { providerName } = node.dto as { providerName?: string };
	return (
		<li aria-selected={node.id === selectedId} className={styles["item"]} role="treeitem">
			<button
				className={styles["node"]}
				onClick={() => {
					onSelect({ forest, id: node.id });
				}}
				type="button"
			>
				{node.alias}
				<span className={styles["badge"]}>{providerName ?? node.dto.key}</span>
			</button>
			{node.children.length > 0 && (
				<ul className={styles["tree"]} role="group">
					{node.children.map((child) => (
						<TreeItem forest={forest} key={child.id} node={child} onSelect={onSelect} selectedId={selectedId} />
					))}
				</ul>
			)}
		</li>
	);
}
