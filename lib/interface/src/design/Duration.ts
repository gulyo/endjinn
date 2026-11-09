import { PREFIX } from "./prefix";

/**
 * Durations used for animations and transitions.
 *
 * Project preference is milliseconds, because animation timeouts are typically subject to being used in TypeScript
 * code as well, and this helps the code remaining consistent.
 */
export enum Duration {
	FANCY = `--${PREFIX}-duration-fancy`,
	LONG = `--${PREFIX}-duration-long`,
	MEDIUM = `--${PREFIX}-duration-medium`,
	SHORT = `--${PREFIX}-duration-short`,
}
