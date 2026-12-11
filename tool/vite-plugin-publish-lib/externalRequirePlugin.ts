import type { Plugin } from "vite";

/** Matches the helper call Rolldown emits for a `require("…")` of a module it kept external. */
const EXTERNAL_REQUIRE = /\b__require\(\s*(["'])([^"']+)\1\s*\)/g;

/**
 * Vite plugin that turns `require("<external peer>")` calls of bundled CommonJS code into real ESM imports.
 *
 * A browser has no `require`, so Rolldown's `__require("react")` helper throws at runtime. Every peer is shared
 * through the import map and exposes its CommonJS `module.exports` as the default export, so the call is replaced
 * by a default import of the same specifier. The plugin runs on the (not yet minified) chunk, where the helper
 * still carries its readable name.
 * @param external the bare specifiers kept external (the shared peers and workspace libraries).
 */
export function externalRequirePlugin(external: string[]): Plugin {
	return {
		name: "@endjinn/vite-plugin-publish-lib:external-require",
		renderChunk(code) {
			const imported = new Map<string, string>();
			const replaced = code.replace(EXTERNAL_REQUIRE, (call: string, _quote: string, specifier: string) => {
				if (!external.includes(specifier)) {
					return call;
				}
				if (!imported.has(specifier)) {
					imported.set(specifier, `__peer${String(imported.size)}`);
				}
				return imported.get(specifier) ?? call;
			});
			if (imported.size === 0) {
				return null;
			}
			const imports = [...imported].map(([specifier, name]) => `import ${name} from ${JSON.stringify(specifier)};`);
			return { code: `${imports.join("\n")}\n${replaced}`, map: null };
		},
	};
}
