import type { ModuleToastVariant } from "./ModuleToastVariant";

/**
 * One Toast. The Renderer owns the defaults of the optional properties.
 */
export interface ModuleToastItem {
	/**
	 * Whether the user can close the Toast before it times out. The Renderer defaults to `true`.
	 */
	dismissible?: boolean;
	/**
	 * Identifies the Toast inside the Module. Assigned by the Module, ascending in the order of arrival.
	 */
	id: string;
	/**
	 * The text shown to the user
	 */
	message: string;
	/**
	 * Keeps the Toast on the screen until the user dismisses it (or an update removes it). Wins over `timeout`.
	 * An explicit flag instead of a zero `timeout`: `timeout` is always taken as given.
	 */
	noTimeout?: boolean;
	/**
	 * Milliseconds the Toast stays visible, counted from the moment it becomes visible. Falls back to
	 * `ModuleToastPayload.defaultTimeout`.
	 */
	timeout?: number;
	/**
	 * The kind of the Toast. The Renderer defaults to `"info"`.
	 */
	variant?: ModuleToastVariant;
}
