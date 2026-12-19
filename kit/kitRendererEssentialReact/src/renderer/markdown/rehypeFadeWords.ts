import type { HastNode } from "./HastNode";

const WHITE_SPACE = /(\s+)/u;

/**
 * Options of {@link rehypeFadeWords}.
 */
export interface RehypeFadeWordsOptions {
	/**
	 * CSS class given to every word span (it carries the fade-in animation).
	 */
	className: string;
}

/**
 * Rehype plugin that wraps every word of the document into a `span` with the given class, so a freshly appended word
 * can fade in. Existing words keep their position among their siblings, which lets React keep their elements (and
 * their finished animation) when text is appended.
 *
 * @param options
 */
export const rehypeFadeWords = ({ className }: RehypeFadeWordsOptions) => {
	const wrap = (node: HastNode): void => {
		node.children = node.children?.flatMap((child): HastNode[] => {
			if (child.type === "text") {
				return (child.value ?? "")
					.split(WHITE_SPACE)
					.filter((part) => part !== "")
					.map((part) =>
						part.trim() === ""
							? { type: "text", value: part }
							: {
									type: "element",
									tagName: "span",
									properties: { className: [className] },
									children: [{ type: "text", value: part }],
								},
					);
			}
			wrap(child);
			return [child];
		});
	};

	return (tree: HastNode): void => {
		wrap(tree);
	};
};
