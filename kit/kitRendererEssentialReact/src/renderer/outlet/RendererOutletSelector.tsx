import type { Alias } from "@endjinn/interface";
import type { ReactElement } from "react";
import type { RendererOutletSelectorProps } from "./RendererOutletSelectorProps";
import styles from "./RendererOutletSelector.module.css";

/**
 * Placeholder click handler of the selector buttons; switching the active Renderer is not implemented yet.
 * @param _alias alias of the Renderer whose button was clicked.
 */
const handleSelect = (_alias: Alias): void => {
	return;
};

/** A column of buttons, one per entry of the Renderer label map. */
export function RendererOutletSelector({
	activeRenderer,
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
						handleSelect(alias);
					}}
				>
					{label}
				</button>
			))}
		</nav>
	);
}
