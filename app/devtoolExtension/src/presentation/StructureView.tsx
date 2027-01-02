import { type ReactElement, useMemo } from "react";
import { ForestSection } from "./ForestSection";
import { NodeDetails } from "./NodeDetails";
import {
	TEXT_FOREST_RENDERABLES,
	TEXT_FOREST_RENDERERS,
	TEXT_FOREST_TRIGGERS,
	TEXT_NO_STRUCTURE,
} from "./presentation.constant";
import styles from "./StructureView.module.css";
import { ForestName } from "../enumerable";
import { type EngineEntry, ForestBuilder, type SelectedNode } from "../model";

const FORESTS = [
	{ forest: ForestName.RENDERABLES, title: TEXT_FOREST_RENDERABLES },
	{ forest: ForestName.RENDERERS, title: TEXT_FOREST_RENDERERS },
	{ forest: ForestName.TRIGGERS, title: TEXT_FOREST_TRIGGERS },
];

const builder = new ForestBuilder();

/**
 * The structure of one Engine: its three forests as trees, and the details of the selected node.
 * @param props.engine The Engine entry; its last received structure is shown.
 * @param props.selectedNode The selected node, if any.
 * @param props.onSelect Selects a node.
 */
export function StructureView({
	engine,
	onSelect,
	selectedNode,
}: {
	engine: EngineEntry;
	onSelect: (node: SelectedNode) => void;
	selectedNode?: SelectedNode;
}): ReactElement {
	const { structure } = engine;
	const forests = useMemo(
		() => FORESTS.map((entry) => ({ ...entry, nodes: builder.build(structure?.[entry.forest] ?? []) })),
		[structure],
	);
	const selectedDto = selectedNode
		? structure?.[selectedNode.forest].find(({ path }) => builder.idOf(path) === selectedNode.id)
		: undefined;

	if (!structure) {
		return <p className={styles["empty"]}>{TEXT_NO_STRUCTURE}</p>;
	}
	return (
		<div className={styles["structure"]}>
			<div className={styles["forests"]}>
				{forests.map(({ forest, nodes, title }) => (
					<ForestSection
						forest={forest}
						key={forest}
						nodes={nodes}
						onSelect={onSelect}
						selectedId={selectedNode?.forest === forest ? selectedNode.id : undefined}
						title={title}
					/>
				))}
			</div>
			<div className={styles["side"]}>
				<NodeDetails dto={selectedDto} />
			</div>
		</div>
	);
}
