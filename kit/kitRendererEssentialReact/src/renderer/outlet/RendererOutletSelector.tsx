import type { ReactElement } from "react";
import type { RendererOutletSelectorProps } from "./RendererOutletSelectorProps";
import styles from "./RendererOutletSelector.module.css";

/** A column of buttons, one per entry of the Renderer label map. */
export function RendererOutletSelector({
	activeRenderer,
	onSelect,
	rendererLabelMap,
}: RendererOutletSelectorProps): ReactElement {
	return (
		<nav className={styles["selector"]}>
			{Object.entries(rendererLabelMap).map(([alias, label]) => (
				<button
					key={alias}
					type="button"
					className={styles["button"]}
					aria-pressed={alias === activeRenderer}
					onClick={() => {
						onSelect?.(alias);
					}}
				>
					{label}
				</button>
			))}
		</nav>
	);
}
