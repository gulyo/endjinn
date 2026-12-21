import type { RendererTextProps } from "./RendererTextProps";
import type { EnDjinnComponent } from "../../interface";
import styles from "./RendererTextComponent.module.css";

/**
 * Displays the primitive value as text, preceded by the label when one is set.
 * `null` and `undefined` values render as empty text.
 */
export const RendererTextComponent: EnDjinnComponent<RendererTextProps> = ({
	text: { label, primitive },
	renderer,
}) => {
	return (
		<div className={`endjinn-text ${styles["text"]}`} id={renderer.pUid}>
			{label ? <span className={styles["label"]}>{label}</span> : null}
			<span>{primitive === null || primitive === undefined ? "" : String(primitive)}</span>
		</div>
	);
};
