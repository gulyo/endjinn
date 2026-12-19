/**
 * Chunks of streamed Markdown, waiting to be committed to the text. Keys are millisecond timestamps (`Date.now()`,
 * made strictly increasing by the Module), so ascending numeric key order is the order of arrival.
 */
export type ModuleMarkdownChunks = Record<string, string>;
