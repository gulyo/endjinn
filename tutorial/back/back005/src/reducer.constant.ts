import type { PathTree } from "@endjinn/interface";
import type { KeyRendererEssential } from "@endjinn/kit-renderer-essential-react";

/**
 * Keys of the Renderers the Reducer creates. Written out as literals, type-checked against `KeyRendererEssential`:
 * the back-end must not import the (React based) Renderer kit at runtime.
 */
export const RENDERER_KEY_INPUT = "input" satisfies `${KeyRendererEssential.INPUT}`;
export const RENDERER_KEY_OUTLET = "outlet" satisfies `${KeyRendererEssential.OUTLET}`;
export const RENDERER_KEY_SEND_DATA = "sendData" satisfies `${KeyRendererEssential.SEND_DATA}`;

/**
 * Name of the Area of the `main` `layoutSingle` Layout of step 005 all the Renderers join.
 */
export const MAIN_AREA = "main";

/**
 * Name (and label) of the text input, also the name of its Module and Renderer.
 */
export const QUERY_NAME = "Query";

/**
 * Name (and label) of the `sendData` button, also the name of its Module and Renderer.
 */
export const SEND_NAME = "Send";

/**
 * Name of the Outlet Renderer (and its Module) showing the results.
 */
export const RESULTS_NAME = "results";

/**
 * `action` of the Messages the `Send` button transmits.
 */
export const SEND_ACTION = "send";

/**
 * Path of the `main` Layout Renderer of step 005.
 */
export const MAIN_PATH: PathTree = ["main"];
