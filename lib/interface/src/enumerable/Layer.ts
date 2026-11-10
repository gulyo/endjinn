import { CSS_VARIABLE_PREFIX } from "./cssVariablePrefix";

/**
 * Layers of the application (z-index)
 */
export enum Layer {
	ELEVATED = `--${CSS_VARIABLE_PREFIX}--layer-elevated`,
	BACKDROP = `--${CSS_VARIABLE_PREFIX}--layer-backdrop`,
	POPOVER = `--${CSS_VARIABLE_PREFIX}--layer-popover`,
	TOAST = `--${CSS_VARIABLE_PREFIX}--layer-toast`,
}
