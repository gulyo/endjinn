import type { ImageSearch } from "./ImageSearch";
import { SvgTile } from "./SvgTile";

/**
 * Not a search: generates `limit` decorative SVG tiles (data urls) showing the query. It needs no network, never fails
 * and gives the same tiles for the same query.
 */
export class SvgTileImageSearch implements ImageSearch {
	readonly #tile = new SvgTile();

	public search(query: string, limit: number): Promise<string[]> {
		return Promise.resolve(
			Array.from({ length: limit }, (_, index) => this.#tile.toDataUrl(query, `${query}#${String(index)}`)),
		);
	}
}
