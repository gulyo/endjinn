import type { RendererLayoutSingleComponentProps } from "./RendererLayoutSingleComponentProps";
import type { RendererLayoutSingleAlias } from "./RendererLayoutSingleAlias";
import type { RendererLayoutSingleArea } from "./RendererLayoutSingleArea";
import type { EnDjinnComponent, LayoutReact, RendererReact } from "../../interface";
import { DEFAULT_LAYOUT_SINGLE_DISPLAY_FORMAT, LAYOUT_SINGLE_AREA_MAIN } from "./layoutSingle.constant";
import styles from "./RendererLayoutSingleComponent.module.css";

/**
 * Displays every Renderer of the "main" Area, in the display format of the layout Module
 * (`row`: horizontal scroll, `column` and `grid`: vertical scroll). Every Renderer sits in a glass-like container
 * `div` carrying its `pUid` in the `data-container-renderer` attribute (a hook for scrolling to a Renderer).
 */
export const RendererLayoutSingleComponent: EnDjinnComponent<RendererLayoutSingleComponentProps> = ({
	layout,
	renderer,
}) => {
	const { areas } = renderer as LayoutReact<RendererLayoutSingleAlias, RendererLayoutSingleArea>;
	const displayFormat = layout[LAYOUT_SINGLE_AREA_MAIN]?.displayFormat ?? DEFAULT_LAYOUT_SINGLE_DISPLAY_FORMAT;
	const area = areas.getSafe(LAYOUT_SINGLE_AREA_MAIN);

	return (
		<div id={renderer.pUid} className={`${styles["layout"]} ${styles[displayFormat]}`}>
			{Array.from(area, (child) => (
				<div key={child.pUid} className={styles["item"]} data-container-renderer={child.pUid}>
					{(child as RendererReact).render()}
				</div>
			))}
		</div>
	);
};
