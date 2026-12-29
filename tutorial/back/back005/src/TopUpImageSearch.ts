import type { ImageSearch } from "./ImageSearch";

/**
 * Takes the results of the primary search and tops them up from the filler search when there are fewer than the limit.
 */
export class TopUpImageSearch implements ImageSearch {
	readonly #filler: ImageSearch;
	readonly #primary: ImageSearch;

	/**
	 * @param primary asked first
	 * @param filler asked for the missing images only
	 */
	public constructor(primary: ImageSearch, filler: ImageSearch) {
		this.#primary = primary;
		this.#filler = filler;
	}

	public async search(query: string, limit: number): Promise<string[]> {
		const urls = await this.#primary.search(query, limit);
		if (urls.length >= limit) {
			return urls;
		}
		return [...urls, ...(await this.#filler.search(query, limit - urls.length))];
	}
}
