import { FENCE_OPEN, INDENTED_LINE, LIST_ITEM } from "./markdownBlock.constant";

/**
 * Splits a Markdown source into its top level blocks, in order. The concatenation of the result equals the source.
 *
 * Blocks are separated by blank lines, with two exceptions: blank lines inside a fenced code block (an unterminated
 * fence swallows the rest of the source) and blank lines inside a list (a list item or an indented line after a blank
 * line continues the list). Everything else - quotes, tables, paragraphs - ends at a blank line, which is what
 * Markdown does too.
 *
 * Used for streamed Markdown: while text is appended, only the last block changes, so the earlier blocks keep the
 * same string and their rendering can be skipped. Link reference definitions are resolved per block, so a definition
 * in a later block does not reach an earlier one.
 *
 * @param source the whole Markdown source
 */
export const splitMarkdownBlocks = (source: string): string[] => {
	const blocks: string[] = [];
	let current: string[] = [];
	let fence: string | undefined;
	let blankBefore = false;
	let inList = false;

	for (const line of source.split(/(?<=\n)/u)) {
		if (fence !== undefined) {
			current.push(line);
			if (line.trim().startsWith(fence)) {
				fence = undefined;
			}
			continue;
		}
		if (line.trim() === "") {
			current.push(line);
			blankBefore = true;
			continue;
		}
		const continuesList = inList && (LIST_ITEM.test(line) || INDENTED_LINE.test(line));
		if (blankBefore && !continuesList) {
			blocks.push(current.join(""));
			current = [];
			inList = false;
		}
		if (current.length === 0) {
			inList = LIST_ITEM.test(line);
		}
		current.push(line);
		blankBefore = false;
		fence = FENCE_OPEN.exec(line)?.[1];
	}
	if (current.join("") !== "") {
		blocks.push(current.join(""));
	}
	return blocks;
};
