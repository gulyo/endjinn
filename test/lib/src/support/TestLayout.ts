import type { Layout, Renderer } from "@endjinn/interface";

/**
 * The dummy Layout of the tests: a Renderer that implements the Layout contract (Areas), without rendering.
 */
export interface TestLayout extends Renderer, Layout {}
