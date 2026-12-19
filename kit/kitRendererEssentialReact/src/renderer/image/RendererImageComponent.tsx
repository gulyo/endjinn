import type { RendererImageProps } from "./RendererImageProps";
import type { EnDjinnComponent } from "../../interface";
import { useSyncExternalStore } from "react";
import { IMAGE_CSS_VARIABLE_ASPECT_RATIO, IMAGE_CSS_VARIABLE_OBJECT_POSITION } from "./image.constant";
import { setCssVariable } from "./setCssVariable";
import styles from "./RendererImageComponent.module.css";

/**
 * Displays the image of a `ModuleImage` as an `img` element. The `base64` source wins over `url`; with no source
 * nothing is rendered. `objectFit` selects a CSS class; `objectPosition` and `aspectRatio` are free-form values, so
 * they are handed to the stylesheet through the `--edj-image-object-position` / `--edj-image-aspect-ratio` custom
 * properties, set on the element by ref (no inline style attribute in the markup - the stylesheet owns the actual
 * declarations). React has no typed `isMap` prop, so it is passed as the plain `ismap` attribute.
 */
export const RendererImageComponent: EnDjinnComponent<RendererImageProps> = ({
	image: {
		url,
		base64,
		alt,
		title,
		width,
		height,
		srcSet,
		sizes,
		loading,
		decoding,
		fetchPriority,
		crossOrigin,
		referrerPolicy,
		useMap,
		isMap,
		draggable,
		objectFit,
		objectPosition,
		aspectRatio,
	},
	observable,
	renderer,
}) => {
	useSyncExternalStore((callBack: () => void) => {
		const subscription = observable.subscribe(callBack);
		return () => {
			subscription.unsubscribe();
		};
	}, renderer.getSnapshot);

	const src = base64 ?? url;
	if (!src) {
		return null;
	}

	const applyCssVariables = (element: HTMLImageElement | null): void => {
		if (!element) {
			return;
		}
		setCssVariable(element, IMAGE_CSS_VARIABLE_OBJECT_POSITION, objectPosition);
		setCssVariable(element, IMAGE_CSS_VARIABLE_ASPECT_RATIO, aspectRatio);
	};

	const imageMapProps = isMap ? { ismap: "" } : {};

	return (
		<img
			id={renderer.pUid}
			className={`${styles["image"]} ${objectFit ? styles[objectFit] : ""}`}
			ref={applyCssVariables}
			{...imageMapProps}
			src={src}
			srcSet={base64 ? undefined : srcSet}
			sizes={base64 ? undefined : sizes}
			alt={alt ?? ""}
			title={title}
			width={width}
			height={height}
			loading={loading}
			decoding={decoding}
			fetchPriority={fetchPriority}
			crossOrigin={crossOrigin}
			referrerPolicy={referrerPolicy}
			useMap={useMap}
			draggable={draggable}
		/>
	);
};
