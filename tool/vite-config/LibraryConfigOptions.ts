import type { PluginOption } from "vite";
import type { PackageJson } from "./PackageJson.ts";

/**
 * Options of `defineLibraryConfig`.
 */
export interface LibraryConfigOptions {
	/** The manifest of the project; decides which imports stay external. */
	readonly packageJson: PackageJson;
	/** Extra project-specific plugins, appended after the shared ones. */
	readonly plugins?: PluginOption[];
	/** Lint the project's stylesheets while building (the project needs a `stylelint.config.ts`). Default: `false`. */
	readonly stylelint?: boolean;
}
