import type { ReactElement } from "react";
import styles from "./Tree.module.css";
import { TreeItem } from "./TreeItem";
import type { ForestName } from "../enumerable";
import type { SelectedNode, TreeNodeView } from "../model";

/**
 * One forest of the structure (e.g. the Renderers) as a titled tree.
 * @param props.title The heading.
 * @param props.forest The forest the nodes belong to.
 * @param props.nodes The root nodes.
 * @param props.selectedId The id of the selected node of this forest, if any.
 * @param props.onSelect Selects a node.
 */
export function ForestSection({
	forest,
	nodes,
	onSelect,
	selectedId,
	title,
}: {
	forest: ForestName;
	nodes: TreeNodeView[];
	onSelect: (node: SelectedNode) => void;
	selectedId?: string;
	title: string;
}): ReactElement {
	return (
		<section className={styles["section"]}>
			<h2 className={styles["title"]}>{title}</h2>
			<ul className={styles["tree"]} role="tree">
				{nodes.map((node) => (
					<TreeItem forest={forest} key={node.id} node={node} onSelect={onSelect} selectedId={selectedId} />
				))}
			</ul>
		</section>
	);
}
