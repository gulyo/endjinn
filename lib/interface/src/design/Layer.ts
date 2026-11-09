import { PREFIX } from "./prefix";

/**
 * Layers of the application (z-index)
 */
export enum Layer {
	ELEVATED = `--${PREFIX}--layer-elevated`,
	BACKDROP = `--${PREFIX}--layer-backdrop`,
	POPOVER = `--${PREFIX}--layer-popover`,
	TOAST = `--${PREFIX}--layer-toast`,
}
