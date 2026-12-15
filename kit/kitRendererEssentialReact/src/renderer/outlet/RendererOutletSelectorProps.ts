import type { Alias } from "@endjinn/interface";

/** Props of the {@link RendererOutletSelector} button column. */
export interface RendererOutletSelectorProps {
	/** Alias of the currently active Renderer; its button is shown as pressed. */
	activeRenderer?: Alias;
	/** Labels of the selectable Renderers, keyed by their alias. */
	rendererLabelMap: { [key: Alias]: string };
}
