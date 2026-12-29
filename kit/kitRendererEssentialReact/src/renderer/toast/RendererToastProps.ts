import type { RendererToastSnapshot } from "./RendererToastSnapshot";

/**
 * Props of the toast Renderer component - the snapshot holds the payload of a `ModuleToast` under the `toast` alias.
 */
export interface RendererToastProps extends RendererToastSnapshot {
	/** Removes the Toast with the given `id` from the Module. */
	dismiss?: (id: string) => void;
}
