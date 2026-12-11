import type { ReactElement } from "react";
import { Board } from "./Board";

export function MotionBoard(): ReactElement {
	return (
		<Board
			hint="Four durations shape every interaction. Hover the controls — the speed you feel is a theme token."
			id="motion"
			title="Motion"
		>
			<ul className="motion" role="list">
				<li className="motion__row">
					<code className="motion__label">duration · short</code>
					<button aria-label="Hover to see a short transition" className="motion__button" type="button">
						hover to fill
					</button>
				</li>
				<li className="motion__row">
					<code className="motion__label">duration · medium</code>
					<span aria-hidden="true" className="motion__swatch"></span>
				</li>
				<li className="motion__row">
					<code className="motion__label">duration · long</code>
					<span aria-hidden="true" className="motion__slider">
						<span className="motion__thumb"></span>
					</span>
				</li>
				<li className="motion__row">
					<code className="motion__label">duration · fancy</code>
					<span aria-hidden="true" className="motion__orbit">
						<span className="motion__planet"></span>
					</span>
				</li>
			</ul>
		</Board>
	);
}
