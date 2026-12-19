/**
 * State of an image: source, attributes of an HTML `img` element, and the CSS properties that control how the image
 * is fitted into its box.
 *
 * `url` and `base64` are alternative sources. When both are set, `base64` wins as it needs no network round trip.
 */
export interface ModuleImagePayload {
	/**
	 * Alternative text; use an empty string for purely decorative images
	 */
	alt?: string;
	/**
	 * CSS `aspect-ratio`, e.g. `"16 / 9"`
	 */
	aspectRatio?: string;
	/**
	 * Source as a base64 encoded data url, like in CSS: `data:image/png;base64,iVBORw0KGgo...`
	 */
	base64?: string;
	/**
	 * CORS settings of the request
	 */
	crossOrigin?: "anonymous" | "use-credentials";
	/**
	 * Decoding hint
	 */
	decoding?: "sync" | "async" | "auto";
	/**
	 * Flag that controls whether the image can be dragged
	 */
	draggable?: boolean;
	/**
	 * Relative fetch priority
	 */
	fetchPriority?: "high" | "low" | "auto";
	/**
	 * Intrinsic height in pixels, used to reserve space before the image is loaded
	 */
	height?: number;
	/**
	 * Flag that marks the image as a server-side image map
	 */
	isMap?: boolean;
	/**
	 * Loading strategy
	 */
	loading?: "eager" | "lazy";
	/**
	 * CSS `object-fit`
	 */
	objectFit?: "fill" | "contain" | "cover" | "none" | "scale-down";
	/**
	 * CSS `object-position`, e.g. `"center top"`
	 */
	objectPosition?: string;
	/**
	 * Referrer policy of the request
	 */
	referrerPolicy?:
		| "no-referrer"
		| "no-referrer-when-downgrade"
		| "origin"
		| "origin-when-cross-origin"
		| "same-origin"
		| "strict-origin"
		| "strict-origin-when-cross-origin"
		| "unsafe-url";
	/**
	 * Display size hints for `srcSet`, the `sizes` attribute
	 */
	sizes?: string;
	/**
	 * Responsive sources, the `srcset` attribute (url sources only)
	 */
	srcSet?: string;
	/**
	 * Advisory title (tooltip)
	 */
	title?: string;
	/**
	 * Source as an url (absolute, relative, or `blob:`)
	 */
	url?: string;
	/**
	 * Name of the image map to use, the `usemap` attribute (including the leading `#`)
	 */
	useMap?: string;
	/**
	 * Intrinsic width in pixels, used to reserve space before the image is loaded
	 */
	width?: number;
}
