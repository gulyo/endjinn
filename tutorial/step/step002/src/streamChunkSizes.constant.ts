/**
 * Sizes (in characters) of the chunks the demo stream is cut into, used in turn. Mixed on purpose: tiny chunks like a
 * token stream, and chunks longer than the commit limit that the Module commits word by word.
 */
export const STREAM_CHUNK_SIZES = [3, 8, 2, 14, 5, 30, 1, 11];

/**
 * Time between two chunks, in milliseconds.
 */
export const STREAM_INTERVAL = 120;
