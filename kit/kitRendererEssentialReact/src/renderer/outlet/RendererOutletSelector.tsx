import type { ReactElement } from "react";
import type { RendererOutletSelectorProps } from "./RendererOutletSelectorProps";
import styles from "./RendererOutletSelector.module.css";

/**
 * A column of rows, one per entry of the Renderer label map: the button selecting the Renderer and, unless the
 * Renderer is flagged read-only, a delete button.
 */
export function RendererOutletSelector({
	activeRenderer,
	onDelete,
	onSelect,
	rendererLabelMap,
	rendererReadOnlyMap,
}: RendererOutletSelectorProps): ReactElement {
	return (
		<nav className={styles["selector"]}>
			{Object.entries(rendererLabelMap).map(([alias, label]) => (
				<div key={alias} className={styles["row"]}>
					<button
						type="button"
						className={styles["button"]}
						aria-pressed={alias === activeRenderer}
						onClick={() => {
							onSelect?.(alias);
						}}
					>
						{label}
					</button>
					{rendererReadOnlyMap?.[alias] ? null : (
						<button
							type="button"
							className={styles["delete"]}
							aria-label={`Delete ${label}`}
							onClick={() => {
								onDelete?.(alias);
							}}
						>
							×
						</button>
					)}
				</div>
			))}
		</nav>
	);
}
