import type { ReactElement } from "react";
import { Board } from "./Board";

export function RadiiBoard(): ReactElement {
	return (
		<Board
			hint="One themed radius, two layered shadows — hover either card to feel the elevation lift."
			id="radii"
			title="Radii & Shadows"
		>
			<div className="radii">
				<article className="radii__card radii__card--resting themed">
					<h3 className="radii__name">Resting</h3>
					<code className="radii__specs">--edj-shadow-subtle</code>
				</article>
				<article className="radii__card radii__card--lifted themed">
					<h3 className="radii__name">Lifted</h3>
					<code className="radii__specs">--edj-shadow-prominent</code>
				</article>
			</div>
			<p className="board__footnote">
				Corners stay consistent — every surface here shares <code>--edj-border-radius</code>, a length-scale token —
				while elevation only ever swaps the shadow.
			</p>
		</Board>
	);
}
