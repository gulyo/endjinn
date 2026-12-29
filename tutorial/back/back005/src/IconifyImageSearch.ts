import { logger } from "@endjinn/util";
import {
	ICONIFY_ICON_COLOR,
	ICONIFY_ICON_SIZE,
	ICONIFY_ID_SEPARATOR,
	ICONIFY_SEARCH_URL,
	ICONIFY_SVG_URL,
} from "./iconify.constant";
import type { ImageSearch } from "./ImageSearch";

/**
 * Searches icons (SVG) with the Iconify API, anonymously. The result urls point to the SVG files Iconify serves. On any
 * failure it logs a warning and finds nothing.
 */
export class IconifyImageSearch implements ImageSearch {
	public async search(query: string, limit: number): Promise<string[]> {
		try {
			const url = new URL(ICONIFY_SEARCH_URL);
			url.searchParams.set("query", query);
			url.searchParams.set("limit", String(limit));
			const response = await fetch(url);
			if (!response.ok) {
				throw new Error(`Iconify answered with ${String(response.status)}.`);
			}
			const { icons } = (await response.json()) as { icons?: string[] };
			return (icons ?? [])
				.slice(0, limit)
				.map(
					(id) =>
						`${ICONIFY_SVG_URL}/${id.replace(ICONIFY_ID_SEPARATOR, "/")}.svg?height=${ICONIFY_ICON_SIZE}&color=${encodeURIComponent(ICONIFY_ICON_COLOR)}`,
				);
		} catch (error) {
			logger.warn("back005: the Iconify icon search failed", error);
			return [];
		}
	}
}
