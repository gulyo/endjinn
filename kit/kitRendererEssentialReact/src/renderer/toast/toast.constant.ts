import type { ModuleToastCorner, ModuleToastVariant } from "@endjinn/kit-module-essential";

/**
 * Corner of the container the Toasts are anchored to, unless the payload says otherwise.
 */
export const TOAST_DEFAULT_CORNER: ModuleToastCorner = "bottomRight";

/**
 * Milliseconds a Toast stays visible when neither the Toast nor the payload sets a timeout.
 */
export const TOAST_DEFAULT_TIMEOUT = 5000;

/**
 * Variant of a Toast that has none.
 */
export const TOAST_DEFAULT_VARIANT: ModuleToastVariant = "info";
