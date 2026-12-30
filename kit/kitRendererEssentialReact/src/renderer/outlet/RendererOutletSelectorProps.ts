import type { Alias } from "@endjinn/interface";

/** Props of the {@link RendererOutletSelector} button column. */
export interface RendererOutletSelectorProps {
	/** Alias of the currently active Renderer; its button is shown as pressed. */
	activeRenderer?: Alias;
	/** Called with the alias of the Renderer whose delete button was clicked. */
	onDelete?: (alias: Alias) => void;
	/** Called with the alias of the Renderer whose button was clicked. */
	onSelect?: (alias: Alias) => void;
	/** Labels of the selectable Renderers, keyed by their alias. */
	rendererLabelMap: { [key: Alias]: string };
	/** Aliases flagged `true` get no delete button; every other Renderer is deletable. */
	rendererReadOnlyMap?: { [key: Alias]: boolean };
}
