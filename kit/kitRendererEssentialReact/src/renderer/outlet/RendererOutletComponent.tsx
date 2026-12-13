import type { RendererOutletComponentProps } from "./RendererOutletComponentProps";
import type { EnDjinnComponent, RendererReact } from "../../interface";
import { useSyncExternalStore } from "react";

export const RendererOutletComponent: EnDjinnComponent<RendererOutletComponentProps> = ({
	activeRenderer,
	observable,
	renderer,
	rendererSelectorFn,
	useRendererSelector,
}) => {
	useSyncExternalStore((callBack: () => void) => {
		const unsubscribe = observable.subscribe(callBack).unsubscribe.bind(observable);
		return () => {
			unsubscribe();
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
