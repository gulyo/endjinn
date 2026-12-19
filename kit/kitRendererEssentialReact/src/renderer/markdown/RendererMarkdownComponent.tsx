import type { RendererMarkdownProps } from "./RendererMarkdownProps";
import type { EnDjinnComponent } from "../../interface";
import { useMemo } from "react";
import remend from "remend";
import { RendererMarkdownBlock } from "./RendererMarkdownBlock";
import { splitMarkdownBlocks } from "./splitMarkdownBlocks";
import styles from "./RendererMarkdownComponent.module.css";

/**
 * Displays the primitive value of a `ModuleMarkdown` (or `ModulePrimitive`) as Markdown, preceded by the label when
 * one is set. The primitive must be a string.
 *
 * Streaming friendly: the source is split into top level blocks, every block is memoized, and the last (possibly
 * still growing) block is passed through `remend`, which closes unterminated emphasis, links, inline code and
 * fences - so partial input never flashes raw markup. Blocks are keyed by index, which is stable for appended text.
 *
 * While a stream is running (`complete === false`, or chunks are waiting) and `fadingDisabled` is not set, the words
 * of the last block are wrapped into spans that fade in; earlier blocks are final and render plain.
 */
export const RendererMarkdownComponent: EnDjinnComponent<RendererMarkdownProps> = ({
	markdown: { label, primitive, chunks, complete, fadingDisabled },
	renderer,
}) => {
	const blocks = useMemo(() => {
		const blockList = splitMarkdownBlocks(primitive);
		const lastIndex = blockList.length - 1;
		return blockList.map((block, index) => (index === lastIndex ? remend(block) : block));
	}, [primitive]);

	const fading = !fadingDisabled && (complete === false || Object.keys(chunks ?? {}).length > 0);

	return (
		<div className={styles["markdown"]} id={renderer.pUid}>
			{label ? <div className={styles["label"]}>{label}</div> : null}
			{blocks.map((block, index) => (
				<RendererMarkdownBlock
					key={index}
					markdown={block}
					fadeClassName={fading && index === blocks.length - 1 ? styles["fade"] : undefined}
				/>
			))}
		</div>
	);
};
