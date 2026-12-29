import type { PathTree } from "@endjinn/interface";
import type { KeyRendererEssential } from "@endjinn/kit-renderer-essential-react";

/**
 * Keys of the Renderers the Reducer creates. Written out as literals, type-checked against `KeyRendererEssential`:
 * the back-end must not import the (React based) Renderer kit at runtime.
 */
export const RENDERER_KEY_IMAGE = "image" satisfies `${KeyRendererEssential.IMAGE}`;
export const RENDERER_KEY_INPUT = "input" satisfies `${KeyRendererEssential.INPUT}`;
export const RENDERER_KEY_OUTLET = "outlet" satisfies `${KeyRendererEssential.OUTLET}`;
export const RENDERER_KEY_LAYOUT_SINGLE = "layoutSingle" satisfies `${KeyRendererEssential.LAYOUT_SINGLE}`;
export const RENDERER_KEY_SEND_DATA = "sendData" satisfies `${KeyRendererEssential.SEND_DATA}`;
export const RENDERER_KEY_TOAST = "toast" satisfies `${KeyRendererEssential.TOAST}`;

/**
 * Name of the Area of the `main` `layoutSingle` Layout of step 005 all the Renderers join.
 */
export const MAIN_AREA = "main";

/**
 * Name (and label) of the text input: the last element of its path.
 */
export const QUERY_NAME = "Query";

/**
 * Name (and label) of the `sendData` button: the last element of its path.
 */
export const SEND_NAME = "Send";

/**
 * Name of the Outlet showing the results: the last element of its path.
 */
export const RESULTS_NAME = "results";

/**
 * Name of the `toast` Renderer (and of its Module) the step creates in the `main` Layout: the last element of its path.
 */
export const TOAST_NAME = "toast";

/**
 * Text of the Toast shown when the client connects.
 */
export const TOAST_CONNECTED_MESSAGE = "Connected to the back-end (back005).";

/**
 * `action` of the Messages the `Send` button transmits.
 */
export const SEND_ACTION = "newGalleryTopic";

/**
 * Number of images a gallery shows (the first results of the search).
 */
export const GALLERY_IMAGE_COUNT = 7;

/**
 * Prefix of the compact name of a gallery; the counter of the Message that created it follows.
 */
export const GALLERY_NAME_PREFIX = "g";

/**
 * Name of the only Area of the `layoutSingle` Layout of a gallery.
 */
export const GALLERY_AREA = "main";

/**
 * Path of the `main` Layout: the root of the Renderer tree of step 005 and of the Module tree mirroring it (the step
 * creates the Layout Module at this path).
 */
export const MAIN_PATH: PathTree = ["main"];

/**
 * Paths of the elements of the UI. **A Module has the same path as the Renderer it supports**: the Module tree
 * mirrors the Renderer tree, so disposing a Module disposes the Modules below it, and with them their Renderers.
 */
export const QUERY_PATH: PathTree = [...MAIN_PATH, QUERY_NAME];
export const SEND_PATH: PathTree = [...MAIN_PATH, SEND_NAME];
export const RESULTS_PATH: PathTree = [...MAIN_PATH, RESULTS_NAME];
export const TOAST_PATH: PathTree = [...MAIN_PATH, TOAST_NAME];
