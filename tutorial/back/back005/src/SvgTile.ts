import { SeededRandom } from "./SeededRandom";
import {
	SVG_DATA_URL_PREFIX,
	SVG_TILE_DISPLAY_SIZE,
	SVG_TILE_FONT_SIZE,
	SVG_TILE_GRADIENT_HUE_SHIFT,
	SVG_TILE_HUE_DRIFT,
	SVG_TILE_HUE_RANGE,
	SVG_TILE_LIGHTNESS_DARK,
	SVG_TILE_LIGHTNESS_LIGHT,
	SVG_TILE_RADIUS_MIN,
	SVG_TILE_RADIUS_SPAN,
	SVG_TILE_SATURATION,
	SVG_TILE_SHAPE_COUNT,
	SVG_TILE_SIZE,
	SVG_TILE_TEXT_MAX_LENGTH,
	XML_ESCAPES,
} from "./svgTile.constant";

/**
 * Draws a decorative SVG tile: a gradient background, a few translucent circles and the topic text. The look comes from
 * the seed only, so the same seed gives the same tile.
 */
export class SvgTile {
	public render(text: string, seed: string): string {
		const random = new SeededRandom(seed);
		const size = SVG_TILE_SIZE;
		const hue = random.next() * SVG_TILE_HUE_RANGE;
		const shapes = Array.from({ length: SVG_TILE_SHAPE_COUNT }, () => {
			const radius = size * (SVG_TILE_RADIUS_MIN + random.next() * SVG_TILE_RADIUS_SPAN);
			const color = this.#color(random, hue, SVG_TILE_LIGHTNESS_LIGHT);
			return `<circle cx="${(random.next() * size).toFixed(0)}" cy="${(random.next() * size).toFixed(0)}" r="${radius.toFixed(0)}" fill="${color}" fill-opacity="0.45"/>`;
		});
		return [
			`<svg xmlns="http://www.w3.org/2000/svg" width="${SVG_TILE_DISPLAY_SIZE}" height="${SVG_TILE_DISPLAY_SIZE}" viewBox="0 0 ${String(size)} ${String(size)}">`,
			`<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">`,
			`<stop offset="0" stop-color="${this.#color(random, hue, SVG_TILE_LIGHTNESS_DARK)}"/>`,
			`<stop offset="1" stop-color="${this.#color(random, hue + SVG_TILE_HUE_RANGE * SVG_TILE_GRADIENT_HUE_SHIFT, SVG_TILE_LIGHTNESS_DARK)}"/>`,
			`</linearGradient></defs>`,
			`<rect width="${String(size)}" height="${String(size)}" fill="url(#g)"/>`,
			...shapes,
			`<text x="${String(size / 2)}" y="${String(size / 2)}" fill="white" font-family="sans-serif" font-size="${String(size * SVG_TILE_FONT_SIZE)}" text-anchor="middle" dominant-baseline="middle">${this.#escape(this.#label(text))}</text>`,
			`</svg>`,
		].join("");
	}

	/**
	 * @param text the topic shown on the tile
	 * @param seed decides the colors and the shapes
	 * @returns the SVG as a data url, usable as an image source
	 */
	public toDataUrl(text: string, seed: string): string {
		return `${SVG_DATA_URL_PREFIX}${encodeURIComponent(this.render(text, seed))}`;
	}

	#color(random: SeededRandom, hue: number, lightness: number): string {
		const shifted = (hue + random.next() * SVG_TILE_HUE_RANGE * SVG_TILE_HUE_DRIFT) % SVG_TILE_HUE_RANGE;
		return `hsl(${shifted.toFixed(0)} ${String(SVG_TILE_SATURATION)}% ${String(lightness)}%)`;
	}

	#escape(text: string): string {
		return text.replaceAll(/["&'<>]/gu, (char) => XML_ESCAPES.get(char) ?? char);
	}

	#label(text: string): string {
		const chars = Array.from(text);
		return chars.length > SVG_TILE_TEXT_MAX_LENGTH ? `${chars.slice(0, SVG_TILE_TEXT_MAX_LENGTH - 1).join("")}…` : text;
	}
}
