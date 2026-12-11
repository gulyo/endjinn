import type { ReactElement } from "react";
import { Board } from "./Board";
import { LAYERS } from "./layers.constant";

export function LayersBoard(): ReactElement {
	return (
		<Board
			hint="Stacking order is themed too — the tokens decide who is on top, bottom to top: elevated, backdrop, popover, toast."
			id="layers"
			title="Layers"
		>
			<div aria-hidden="true" className="stage">
				{LAYERS.map((layer) => (
					<div className={`stage__card stage__card--${layer}`} key={layer}>
						<b>{layer}</b>
						<code>--edj-layer-{layer}</code>
					</div>
				))}
			</div>
		</Board>
	);
}
