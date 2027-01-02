import type { BridgeMessagePage } from "@endjinn/devtools";

/**
 * Temporary raw view of the panel (phase 3 of the DevTools plan): appends every page message as formatted JSON to a
 * list element. Replaced by the React panel in phase 4.
 */
export class PanelLogView {
	readonly #list: HTMLElement;

	/**
	 * @param list The list element (`<ol>`) the entries are appended to.
	 */
	public constructor(list: HTMLElement) {
		this.#list = list;
	}

	/**
	 * Appends one page message.
	 * @param message The message forwarded by the content script.
	 */
	public append(message: BridgeMessagePage): void {
		const item = document.createElement("li");
		const pre = document.createElement("pre");
		pre.textContent = JSON.stringify(message, null, "\t");
		item.append(pre);
		this.#list.append(item);
	}
}
