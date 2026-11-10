import { CSS_VARIABLE_PREFIX } from "./cssVariablePrefix";

/**
 * Durations used for animations and transitions.
 *
 * Project preference is milliseconds, because animation timeouts are typically subject to being used in TypeScript
 * code as well, and this helps the code remaining consistent.
 */
export enum Duration {
	FANCY = `--${CSS_VARIABLE_PREFIX}-duration-fancy`,
	LONG = `--${CSS_VARIABLE_PREFIX}-duration-long`,
	MEDIUM = `--${CSS_VARIABLE_PREFIX}-duration-medium`,
	SHORT = `--${CSS_VARIABLE_PREFIX}-duration-short`,
}
