/**
 * Searches images by a text query.
 */
export interface ImageSearch {
	/**
	 * @param query text to search for
	 * @param limit maximum number of urls to return
	 * @returns urls of the found images, best match first; empty when nothing was found
	 */
	search(query: string, limit: number): Promise<string[]>;
}
