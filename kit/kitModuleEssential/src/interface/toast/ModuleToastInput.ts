import type { ModuleToastItem } from "./ModuleToastItem";

/**
 * A new Toast as accepted by `ModuleToast.update({ toast })`: an item without the `id` (the Module assigns it) and
 * with an optional `variant`.
 */
export type ModuleToastInput = Omit<ModuleToastItem, "id" | "variant"> & Partial<Pick<ModuleToastItem, "variant">>;
