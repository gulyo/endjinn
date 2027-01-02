import type { ReactElement } from "react";
import {
	TEXT_CLEAR,
	TEXT_ENGINE,
	TEXT_PAYLOAD,
	TEXT_REFRESH,
	TEXT_VIEW_MESSAGES,
	TEXT_VIEW_STRUCTURE,
} from "./presentation.constant";
import styles from "./Toolbar.module.css";
import { ViewTab } from "../enumerable";
import type { PanelState, PanelStore } from "../model";

const VIEWS = [
	{ label: TEXT_VIEW_STRUCTURE, view: ViewTab.STRUCTURE },
	{ label: TEXT_VIEW_MESSAGES, view: ViewTab.MESSAGES },
];

/**
 * The panel toolbar: view tabs, Engine picker, payload switch (Message view), refresh and clear.
 * @param props.state The current panel state.
 * @param props.store The panel store, changed by the controls.
 * @param props.onRefresh Asks the selected Engine for its structure.
 */
export function Toolbar({
	onRefresh,
	state,
	store,
}: {
	onRefresh: (engine?: string) => void;
	state: PanelState;
	store: PanelStore;
}): ReactElement {
	return (
		<header className={styles["toolbar"]}>
			<nav className={styles["tabs"]}>
				{VIEWS.map(({ label, view }) => (
					<button
						aria-pressed={state.view === view}
						className={styles["button"]}
						key={view}
						onClick={() => {
							store.selectView(view);
						}}
						type="button"
					>
						{label}
					</button>
				))}
			</nav>
			<label className={styles["field"]}>
				{TEXT_ENGINE}
				<select
					onChange={(event) => {
						store.selectEngine(event.target.value);
					}}
					value={state.selectedEngine ?? ""}
				>
					{[...state.engines.values()].map(({ messages, pUid }) => (
						<option key={pUid} value={pUid}>
							{`${pUid} (${String(messages.length)})`}
						</option>
					))}
				</select>
			</label>
			{state.view === ViewTab.MESSAGES && (
				<label className={styles["field"]}>
					<input
						checked={state.showPayload}
						onChange={(event) => {
							store.setShowPayload(event.target.checked);
						}}
						type="checkbox"
					/>
					{TEXT_PAYLOAD}
				</label>
			)}
			<span className={styles["spacer"]} />
			<button
				className={styles["button"]}
				onClick={() => {
					onRefresh(state.selectedEngine);
				}}
				type="button"
			>
				{TEXT_REFRESH}
			</button>
			<button
				className={styles["button"]}
				onClick={() => {
					store.clear();
				}}
				type="button"
			>
				{TEXT_CLEAR}
			</button>
		</header>
	);
}
