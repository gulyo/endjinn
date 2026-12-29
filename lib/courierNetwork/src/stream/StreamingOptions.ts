import type { StreamParser } from "./StreamParser";

/**
 * What distinguishes the streaming Couriers: the framing of the response.
 */
export interface StreamingOptions {
	/**
	 * Value of the `Accept` request header, the media type of the framing.
	 */
	accept: string;
	/**
	 * Creates the parser of one response (parsers buffer, so each response needs its own).
	 */
	createParser: () => StreamParser;
}
