import { type ReactNode, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import type { Engine } from "@endjinn/interface";

/**
 * Create the React root in the element with the given id and render the application into it.
 * @param elementId the id of the host element (`root` in `index.html`).
 * @param engine
 */
export function renderRoot({ elementId, engine }: { elementId: string; engine: Engine }): void {
	const host = document.getElementById(elementId);
	if (!host) {
		throw new Error(`React root element "#${elementId}" not found.`);
	}
	createRoot(host).render(
		<StrictMode>
			<div className="app">
				<App />
				<div className="app__content">{engine.getRenderer(["main"])?.render() as ReactNode}</div>
			</div>
		</StrictMode>,
	);
}
