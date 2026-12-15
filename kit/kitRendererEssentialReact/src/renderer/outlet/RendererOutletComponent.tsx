import type { RendererOutletComponentProps } from "./RendererOutletComponentProps";
import type { EnDjinnComponent, RendererReact } from "../../interface";
import { useSyncExternalStore } from "react";

export const RendererOutletComponent: EnDjinnComponent<RendererOutletComponentProps> = ({
	outlet: { activeRenderer, useRendererSelector },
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
	if (useRendererSelector && !rendererSelectorFn) {
		return null;
	}

	if (!activeRenderer) {
		return null;
	}

	const toRender = (
		useRendererSelector && rendererSelectorFn ? rendererSelectorFn(activeRenderer) : renderer.getNode(activeRenderer)
	) as RendererReact | undefined;

	if (!toRender) {
		return null;
	}

	return <div id={renderer.pUid}>{toRender.render()}</div>;
};
