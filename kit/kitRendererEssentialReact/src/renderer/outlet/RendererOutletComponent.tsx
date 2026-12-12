import type { RendererOutletComponentProps } from "./RendererOutletComponentProps";
import type { EnDjinnComponent } from "../../interface";
import { useSyncExternalStore } from "react";

export const RendererOutletComponent: EnDjinnComponent<RendererOutletComponentProps> = ({
	activeRenderer,
	id,
	getSnapshot,
	observable,
}) => {
	useSyncExternalStore((callBack: () => void) => {
		const unsubscribe = observable.subscribe(callBack).unsubscribe.bind(observable);
		return () => {
			unsubscribe();
		};
	}, getSnapshot);

	if (!activeRenderer) {
		return null;
	}
	return <div id={id}>{activeRenderer}</div>;
};
