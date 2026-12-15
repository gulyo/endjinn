import type { RendererTextProps } from "./RendererTextProps";
import type { EnDjinnComponent } from "../../interface";
import { useSyncExternalStore } from "react";

/**
 * Displays the primitive value as text, preceded by the label when one is set.
 * `null` and `undefined` values render as empty text.
 */
export const RendererTextComponent: EnDjinnComponent<RendererTextProps> = ({
	text: { label, primitive },
	observable,
	renderer,
}) => {
	useSyncExternalStore((callBack: () => void) => {
		const subscription = observable.subscribe(callBack);
		return () => {
			subscription.unsubscribe();
		};
	}, renderer.getSnapshot);

	return (
		<div className="endjinn-text" id={renderer.pUid}>
			{label ? <span>{label}</span> : null}
			<span>{primitive === null || primitive === undefined ? "" : String(primitive)}</span>
		</div>
	);
};
