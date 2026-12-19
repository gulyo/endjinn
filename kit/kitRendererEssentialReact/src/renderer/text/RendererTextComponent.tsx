import type { RendererTextProps } from "./RendererTextProps";
import type { EnDjinnComponent } from "../../interface";

/**
 * Displays the primitive value as text, preceded by the label when one is set.
 * `null` and `undefined` values render as empty text.
 */
export const RendererTextComponent: EnDjinnComponent<RendererTextProps> = ({
	text: { label, primitive },
	renderer,
}) => {
	return (
		<div className="endjinn-text" id={renderer.pUid}>
			{label ? <span>{label}</span> : null}
			<span>{primitive === null || primitive === undefined ? "" : String(primitive)}</span>
		</div>
	);
};
