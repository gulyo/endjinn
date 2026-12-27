import type { PathTree } from "@endjinn/interface";

/**
 * Path of the `ModuleSendData` Module holding the state of the button.
 */
export const SEND_DATA_MODULE_PATH: PathTree = ["sendData"];

/**
 * Path of the `sendData` Renderer.
 */
export const SEND_DATA_RENDERER_PATH: PathTree = ["main", "sendData"];

/**
 * Label of the button.
 */
export const SEND_DATA_LABEL = "Send data";

/**
 * `action` of the Messages the button transmits.
 */
export const SEND_DATA_ACTION = "send";
