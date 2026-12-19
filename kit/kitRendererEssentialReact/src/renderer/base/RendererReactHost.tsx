import type { ReactNode } from "react";
import { useCallback, useSyncExternalStore } from "react";
import type { RendererReact } from "../../interface";

/**
 * Props of {@link RendererReactHost}.
 */
export interface RendererReactHostProps {
	/** The Renderer whose output is hosted. */
	renderer: RendererReact;
}

/**
 * Hosts the output (`renderContent`) of every React Renderer: it subscribes to the Renderer's update observable and re-renders on each
 * update, calling `renderContent` of the Renderer again so the component gets the **current** props.
 *
 * Without it the component would keep the props the parent (e.g. a Layout) rendered with, as nothing re-renders the
 * parent when only a child's Module changes. `createRendererReactBase.render` returns it, so components need no
 * subscription of their own.
 */
export const RendererReactHost = ({ renderer }: RendererReactHostProps): ReactNode => {
	const { observable } = renderer.getProps();
	const subscribe = useCallback(
		(callBack: () => void) => {
			const subscription = observable.subscribe(callBack);
			return () => {
				subscription.unsubscribe();
			};
		},
		[observable],
	);
	useSyncExternalStore(subscribe, renderer.getSnapshot);
	return renderer.renderContent();
};
