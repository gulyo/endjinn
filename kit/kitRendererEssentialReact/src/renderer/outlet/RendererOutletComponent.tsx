import type { RendererOutletComponentProps } from "./RendererOutletComponentProps";
import type { EnDjinnComponent, RendererReact } from "../../interface";
import { useSyncExternalStore } from "react";
import { RendererOutletSelector } from "./RendererOutletSelector";
import styles from "./RendererOutletComponent.module.css";

export const RendererOutletComponent: EnDjinnComponent<RendererOutletComponentProps> = ({
	outlet: { activeRenderer, rendererLabelMap, useRendererSelector },
	observable,
	renderer,
	rendererSelectorFn,
}) => {
	useSyncExternalStore((callBack: () => void) => {
		const subscription = observable.subscribe(callBack);
		return () => {
			subscription.unsubscribe();
		};
	}, renderer.getSnapshot);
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
			<RendererOutletSelector activeRenderer={activeRenderer} rendererLabelMap={rendererLabelMap} />
			<div className={styles["content"]}>{toRender?.render()}</div>
		</div>
	);
};
