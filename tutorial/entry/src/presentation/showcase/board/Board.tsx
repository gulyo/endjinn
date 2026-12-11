import type { ReactElement, ReactNode } from "react";

/** Properties of {@link Board}. */
export interface BoardProps {
	/** The board content, rendered below the hint. */
	children: ReactNode;
	/** The explanatory sentence under the title. */
	hint: ReactNode;
	/** The id of the board; the heading id is derived from it. */
	id: string;
	/** The board title. */
	title: ReactNode;
}

/** The shared section frame of the design-system demo. */
export function Board({ children, hint, id, title }: BoardProps): ReactElement {
	const headingId = `heading-${id}`;
	return (
		<section aria-labelledby={headingId} className="board themed">
			<h2 className="board__title" id={headingId}>
				{title}
			</h2>
			<p className="board__hint">{hint}</p>
			{children}
		</section>
	);
}
