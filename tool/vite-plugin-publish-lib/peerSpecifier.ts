/** A peer specifier split into its package name and `exports` section key. */
export interface PeerSpecifier {
	/** The package name (e.g. `react-dom` or `@scope/pkg`). */
	packageName: string;
	/** The `exports` section key: `.` for the package root, `./client` for `react-dom/client`. */
	section: string;
}

/**
 * Split a peer specifier (`react`, `react/jsx-runtime`, `@scope/pkg/sub`) into the package name and
 * the `exports` section it addresses, so subpath entries of a peer can be bundled and mapped on their own.
 * @param specifier the bare specifier as written in the `peers` option or a `peerDependencies` field.
 */
export function splitPeerSpecifier(specifier: string): PeerSpecifier {
	const parts = specifier.split("/");
	const nameLength = specifier.startsWith("@") ? 2 : 1;
	const packageName = parts.slice(0, nameLength).join("/");
	const subpath = parts.slice(nameLength).join("/");
	return { packageName, section: subpath === "" ? "." : `./${subpath}` };
}
