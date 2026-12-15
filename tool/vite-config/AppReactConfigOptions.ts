import type { PluginOption } from "vite";

/**
 * Options of `defineAppReactConfig`.
 */
export interface AppReactConfigOptions {
	/** Extra project-specific plugins, appended after the shared ones. */
	readonly plugins?: PluginOption[];
	/** Lint the project's stylesheets while building (the project needs a `stylelint.config.ts`). Default: `true`. */
	readonly stylelint?: boolean;
}
