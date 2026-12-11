import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

/**
 * Create the React root in the element with the given id and render the application into it.
 * @param elementId the id of the host element (`root` in `index.html`).
 */
export function renderRoot(elementId = "root"): void {
	const host = document.getElementById(elementId);
	if (!host) {
		throw new Error(`React root element "#${elementId}" not found.`);
	}
	createRoot(host).render(
		<StrictMode>
			<App />
		</StrictMode>,
	);
}
