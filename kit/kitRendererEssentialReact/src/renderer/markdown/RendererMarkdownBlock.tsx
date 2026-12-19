import { memo } from "react";
import ReactMarkdown from "react-markdown";
import { MARKDOWN_REMARK_PLUGINS } from "./markdown.constant";
import { rehypeFadeWords } from "./rehypeFadeWords";

/**
 * Props of {@link RendererMarkdownBlock}.
 */
export interface RendererMarkdownBlockProps {
	/**
	 * When set, every word of the block is wrapped into a span with this class (fade-in of streamed text).
	 */
	fadeClassName?: string;
	markdown: string;
}

/**
 * Renders one top level Markdown block. Memoized on its props, so finished blocks of a streamed document are not
 * re-rendered when only the last block grows.
 */
export const RendererMarkdownBlock = memo(({ markdown, fadeClassName }: RendererMarkdownBlockProps) => (
	<ReactMarkdown
		remarkPlugins={MARKDOWN_REMARK_PLUGINS}
		rehypePlugins={fadeClassName ? [[rehypeFadeWords, { className: fadeClassName }]] : undefined}
	>
		{markdown}
	</ReactMarkdown>
));

RendererMarkdownBlock.displayName = "RendererMarkdownBlock";
