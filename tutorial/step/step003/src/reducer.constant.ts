import type { PathTree } from "@endjinn/interface";

/**
 * Path of the Module holding the formatted system information (`SYSTEM_INIT` Messages).
 */
export const SYS_MODULE_PATH: PathTree = ["sysInfo"];

/**
 * Path of the Module holding the formatted collected data (`DATA` Messages).
 */
export const DATA_MODULE_PATH: PathTree = ["collectedData"];

/**
 * Path of the `markdown` Renderer (sysRenderer) displaying the system information.
 */
export const SYS_RENDERER_PATH: PathTree = ["main", "sysInfo"];

/**
 * Path of the `markdown` Renderer (dataRenderer) displaying the collected data.
 */
export const DATA_RENDERER_PATH: PathTree = ["main", "collectedData"];

export const SYS_LABEL = "System information";

export const DATA_LABEL = "Collected data";
