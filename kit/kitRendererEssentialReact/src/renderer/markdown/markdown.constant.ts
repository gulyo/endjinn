import remarkGfm from "remark-gfm";
import type { Options } from "react-markdown";

/**
 * Remark plugins of the Markdown Renderer: GitHub flavoured Markdown (tables, task lists, strikethrough, autolinks).
 * Raw HTML in the source is intentionally not enabled - it is ignored by `react-markdown`.
 */
export const MARKDOWN_REMARK_PLUGINS: Options["remarkPlugins"] = [remarkGfm];
