import type { ReactElement } from "react";
import styles from "./App.module.css";
import { MessageLog } from "./MessageLog";
import { TEXT_EMPTY } from "./presentation.constant";
import { StructureView } from "./StructureView";
import { Toolbar } from "./Toolbar";
import { usePanelState } from "./usePanelState";
import { ViewTab } from "../enumerable";
import type { PanelStore } from "../model";

/**
 * The EnDjinn DevTools panel: the toolbar and the selected view of the selected Engine.
 * @param props.store The panel store.
 * @param props.onRefresh Asks the Engine (all Engines without a `pUid`) for its structure.
 */
export function App({ onRefresh, store }: { onRefresh: (engine?: string) => void; store: PanelStore }): ReactElement {
	const state = usePanelState(store);
	const engine = state.selectedEngine === undefined ? undefined : state.engines.get(state.selectedEngine);

	const renderView = (): ReactElement => {
		if (!engine) {
			return <p className={styles["empty"]}>{TEXT_EMPTY}</p>;
		}
		if (state.view === ViewTab.MESSAGES) {
			return <MessageLog messages={engine.messages} showPayload={state.showPayload} />;
		}
		return (
			<StructureView
				engine={engine}
				onSelect={(node) => {
					store.selectNode(node);
				}}
				selectedNode={state.selectedNode}
			/>
		);
	};

	return (
		<div className={styles["app"]}>
			<Toolbar onRefresh={onRefresh} state={state} store={store} />
			<main className={styles["content"]}>{renderView()}</main>
		</div>
	);
}
