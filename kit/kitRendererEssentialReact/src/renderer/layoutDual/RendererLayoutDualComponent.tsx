import type { RendererLayoutDualComponentProps } from "./RendererLayoutDualComponentProps";
import type { RendererLayoutDualAlias } from "./RendererLayoutDualAlias";
import type { RendererLayoutDualArea } from "./RendererLayoutDualArea";
import type { EnDjinnComponent, LayoutReact, RendererReact } from "../../interface";
import { LAYOUT_DUAL_AREAS } from "./layoutDual.constant";
import styles from "./RendererLayoutDualComponent.module.css";

/**
 * Displays the Renderers of the "primary" and "secondary" Areas next to each other (`primary` left), or - with
 * `layout.stacked` - below each other, dividing the space in the golden ratio (the primary one is larger). Each Area
 * scrolls vertically on its own; the Layout fills its parent.
 */
export const RendererLayoutDualComponent: EnDjinnComponent<RendererLayoutDualComponentProps> = ({
	layout,
	renderer,
}) => {
	const { areas } = renderer as LayoutReact<RendererLayoutDualAlias, RendererLayoutDualArea>;

	return (
		<div id={renderer.pUid} className={`${styles["layout"]} ${layout.stacked ? styles["stacked"] : ""}`}>
			{LAYOUT_DUAL_AREAS.map((areaName) => (
				<div key={areaName} className={`${styles["area"]} ${styles[areaName]}`} data-area={areaName}>
					{Array.from(areas.getSafe(areaName), (child) => (
						<div key={child.pUid} className={styles["item"]} data-container-renderer={child.pUid}>
							{(child as RendererReact).render()}
						</div>
					))}
				</div>
			))}
		</div>
	);
};
