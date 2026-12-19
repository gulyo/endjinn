import type { RendererMarkdownSnapshot } from "./RendererMarkdownSnapshot";

/**
 * Props of the markdown Renderer component - the snapshot holds the payload of a `ModuleMarkdown` (or of a plain
 * `ModulePrimitive`: label + Markdown source as the primitive value) under the `markdown` alias.
 */
export type RendererMarkdownProps = RendererMarkdownSnapshot;
