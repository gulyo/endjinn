import type { BridgeMessagePage } from "@endjinn/devtools";
import { MessageType } from "@endjinn/interface";
import type { EngineEntry } from "./EngineEntry";
import { MESSAGE_LOG_LIMIT, UNKNOWN_ENGINE } from "./model.constant";
import type { PanelState } from "./PanelState";
import type { SelectedNode } from "./SelectedNode";
import { ViewTab } from "../enumerable";

/**
 * Holds the panel state and notifies subscribers of its changes; shaped for React's `useSyncExternalStore`
 * (`subscribe` / `getState` are bound arrow functions, every change creates a new state object).
 */
export class PanelStore {
	readonly #listeners = new Set<() => void>();
	#state: PanelState = { engines: new Map(), showPayload: false, view: ViewTab.STRUCTURE };

	/**
	 * @returns The current state.
	 */
	public readonly getState = (): PanelState => this.#state;

	/**
	 * @param listener Called after every change.
	 * @returns Unsubscribes the listener.
	 */
	public readonly subscribe = (listener: () => void): (() => void) => {
		this.#listeners.add(listener);
		return () => {
			this.#listeners.delete(listener);
		};
	};

	/**
	 * Forgets every Engine (e.g. after the inspected page navigated); the view settings stay.
	 */
	public clear(): void {
		this.#update({ engines: new Map(), selectedEngine: undefined, selectedNode: undefined });
	}

	/**
	 * Records a page message: appends the Message to its Engine's log and, for `SYSTEM_STRUCTURE`, replaces the
	 * Engine's structure. The first Engine heard of becomes the selected one.
	 * @param page The message forwarded by the content script.
	 */
	public receive({ engine, message }: BridgeMessagePage): void {
		const pUid = engine ?? UNKNOWN_ENGINE;
		const previous = this.#state.engines.get(pUid);
		const entry: EngineEntry = {
			messages: [...(previous?.messages ?? []), message].slice(-MESSAGE_LOG_LIMIT),
			pUid,
			structure: message.type === MessageType.SYSTEM_STRUCTURE ? message.structure : previous?.structure,
		};
		this.#update({
			engines: new Map(this.#state.engines).set(pUid, entry),
			selectedEngine: this.#state.selectedEngine ?? pUid,
		});
	}

	/**
	 * @param pUid The Engine to show.
	 */
	public selectEngine(pUid: string): void {
		this.#update({ selectedEngine: pUid, selectedNode: undefined });
	}

	/**
	 * @param node The node to show the details of; `undefined` clears the selection.
	 */
	public selectNode(node: SelectedNode | undefined): void {
		this.#update({ selectedNode: node });
	}

	/**
	 * @param view The view to show.
	 */
	public selectView(view: ViewTab): void {
		this.#update({ view });
	}

	/**
	 * @param showPayload Whether the Message log shows the payloads.
	 */
	public setShowPayload(showPayload: boolean): void {
		this.#update({ showPayload });
	}

	#update(change: Partial<PanelState>): void {
		this.#state = { ...this.#state, ...change };
		this.#listeners.forEach((listener) => {
			listener();
		});
	}
}
