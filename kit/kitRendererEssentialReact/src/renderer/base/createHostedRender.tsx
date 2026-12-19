import type { ReactNode } from "react";
import type { RendererReact } from "../../interface";
import { RendererReactHost } from "./RendererReactHost";

/**
 * Creates the `render` function of a Renderer: it returns a {@link RendererReactHost} keyed by the Renderer, so
 * different Renderers sharing a place (e.g. in an outlet) never share component state.
 * @param renderer the Renderer
 */
export const createHostedRender = (renderer: RendererReact): (() => ReactNode) => {
	const renderHosted = (): ReactNode => <RendererReactHost key={renderer.pUid} renderer={renderer} />;
	return renderHosted;
};
