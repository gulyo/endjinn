/**
 * How Commands sent to an Engine were handed over.
 */
export enum CommandDelivery {
	/**
	 * Written to the open envelope stream of the Engine right away.
	 */
	STREAMED = "streamed",
	/**
	 * No stream is open: the Commands wait for the next Message of the Engine and travel in its response.
	 */
	QUEUED = "queued",
}
