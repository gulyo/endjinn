import type { ReactElement } from "react";
import { Board } from "./Board";
import { PALETTE_INKS, PALETTE_SURFACES } from "./palette.constant";

export function PaletteBoard(): ReactElement {
	return (
		<Board
			hint="Seven surfaces — each card is its background color, written in its matching ink."
			id="palette"
			title="Palette"
		>
			<div className="palette">
				{PALETTE_SURFACES.map((surface) => (
					<article className={`tile tile--${surface}`} key={surface}>
						<p className="tile__sample">Reads on {surface}</p>
						<p className="tile__note">
							bg-{surface} · text-{surface}
						</p>
					</article>
				))}
			</div>

			<ul className="ink themed" role="list">
				{PALETTE_INKS.map((ink) => (
					<li className={`ink__item ink__item--${ink}`} key={ink}>
						<span className="ink__glyph">Aa</span>
						{ink}
					</li>
				))}
			</ul>
		</Board>
	);
}
