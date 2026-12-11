import type { ReactElement } from "react";
import { Board } from "./Board";
import { SPACING_CARDS, SPACING_STEPS } from "./spacing.constant";

export function SpacingBoard(): ReactElement {
	return (
		<Board
			hint="Length variables drive real padding, avatar sizes and layout gaps — not just numbers on a slide."
			id="spacing"
			title="Spacing & Sizing"
		>
			<div className="spacing">
				{SPACING_CARDS.map((card) => (
					<article className={`card themed card--${card.modifier}`} key={card.modifier}>
						<span aria-hidden="true" className="card__avatar"></span>
						<h3 className="card__name">{card.name}</h3>
						<code className="card__specs">{card.specs}</code>
					</article>
				))}
			</div>

			<ul className="scale" role="list">
				{SPACING_STEPS.map((step) => (
					<li className={`scale__step scale__step--x${String(step)}`} key={step}>
						<span aria-hidden="true" className="scale__swatch"></span>
						<span className="scale__caption">×{step}</span>
						<span className="scale__value">{step}px</span>
					</li>
				))}
			</ul>
			<p className="board__footnote">
				At a 16px base each token is exactly its step in pixels — ×1 is 1px, ×4 is 4px, ×16 is 16px — up to ×768 for
				full-bleed layouts.
			</p>
		</Board>
	);
}
