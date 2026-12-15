/**
 * The slice of a `package.json` the presets read. Every field is optional: a manifest without `dependencies` or
 * `peerDependencies` is valid input.
 */
export interface PackageJson {
	readonly name?: string;
	readonly dependencies?: Readonly<Record<string, string>>;
	readonly peerDependencies?: Readonly<Record<string, string>>;
}
