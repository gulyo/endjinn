/**
 * Opening line of a fenced code block (up to three spaces of indent, three or more backticks or tildes).
 */
export const FENCE_OPEN = /^ {0,3}(`{3,}|~{3,})/u;

/**
 * First line of a list item (bullet or ordered).
 */
export const LIST_ITEM = /^ {0,3}(?:[-*+]|\d{1,9}[.)])[ \t]/u;

/**
 * A line indented enough to belong to the list item above it.
 */
export const INDENTED_LINE = /^(?: {2,}|\t)/u;
