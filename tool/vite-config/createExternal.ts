import type { PackageJson } from "./PackageJson.ts";

/**
 * Creates the Rolldown `external` predicate of a library build: the package itself, its `dependencies` and its
 * `peerDependencies` stay external (also their subpaths such as `react/jsx-runtime`), so only the library's own code
 * is bundled. Missing `dependencies` / `peerDependencies` sections are treated as empty.
 * @param packageJson The manifest of the project being built.
 */
export const createExternal = (packageJson: PackageJson): ((id: string) => boolean) => {
	const names: string[] = [
		...(packageJson.name === undefined ? [] : [packageJson.name]),
		...Object.keys(packageJson.dependencies ?? {}),
		...Object.keys(packageJson.peerDependencies ?? {}),
	];

	return (id: string): boolean => names.some((name: string) => id === name || id.startsWith(`${name}/`));
};
