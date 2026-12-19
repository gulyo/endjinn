/**
 * Delay between two commits of streamed text, in milliseconds.
 */
export const MARKDOWN_COMMIT_DELAY = 30;

/**
 * The longest time the displayed text may lag behind the received text, in milliseconds. A bigger backlog shortens
 * the delay between commits.
 */
export const MARKDOWN_MAX_LAG = 1000;

/**
 * Average word length (with the space), used to estimate how many commits a backlog needs.
 */
export const MARKDOWN_AVERAGE_WORD_LENGTH = 6;
