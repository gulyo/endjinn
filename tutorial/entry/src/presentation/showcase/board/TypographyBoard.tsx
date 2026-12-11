import type { ReactElement } from "react";
import { Board } from "./Board";

export function TypographyBoard(): ReactElement {
	return (
		<Board hint="Four font roles drive every heading, body text and annotation." id="typography" title="Typography">
			<article className="type themed">
				<p className="type__kicker">Design that speaks in tokens</p>
				<h3 className="type__title">Titles open the story</h3>
				<h4 className="type__header">Headings give it shape</h4>
				<p className="type__body">
					Body text reads in the default font: a familiar stack, a comfortable line height and metrics that stay
					identical on every operating system.
				</p>
				<p className="type__hint">Hints and side annotations render in the subtitle font.</p>
			</article>
		</Board>
	);
}
