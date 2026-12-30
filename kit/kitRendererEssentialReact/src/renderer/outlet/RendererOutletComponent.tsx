import type { RendererOutletComponentProps } from "./RendererOutletComponentProps";
import type { EnDjinnComponent, RendererReact } from "../../interface";
import { RendererOutletSelector } from "./RendererOutletSelector";
import styles from "./RendererOutletComponent.module.css";

export const RendererOutletComponent: EnDjinnComponent<RendererOutletComponentProps> = ({
	deleteRenderer,
	outlet: { activeRenderer, rendererLabelMap, rendererReadOnlyMap, useRendererSelector },
	renderer,
	rendererSelectorFn,
	selectRenderer,
}) => {
	const hasLabels = !!rendererLabelMap && Object.keys(rendererLabelMap).length > 0;

	const toRender =
		activeRenderer && !(useRendererSelector && !rendererSelectorFn)
			? ((useRendererSelector && rendererSelectorFn
					? rendererSelectorFn(activeRenderer)
					: renderer.getNode(activeRenderer)) as RendererReact | undefined)
			: undefined;

	if (!hasLabels) {
		return toRender ? <div id={renderer.pUid}>{toRender.render()}</div> : null;
	}

	return (
		<div id={renderer.pUid} className={styles["outlet"]}>
			<RendererOutletSelector
				activeRenderer={activeRenderer}
				onDelete={deleteRenderer}
				onSelect={selectRenderer}
				rendererLabelMap={rendererLabelMap}
				rendererReadOnlyMap={rendererReadOnlyMap}
			/>
			<div className={styles["content"]}>{toRender?.render()}</div>
		</div>
	);
};
