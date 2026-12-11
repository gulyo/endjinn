import type { Plugin } from "vite";
import { PEER_ENTRY_ID, RESOLVED_PEER_ENTRY_ID } from "./peerEntry.constant.ts";

/**
 * Vite plugin that serves the virtual module used as the bundle entry of a CommonJS peer, so the single
 * ESM file built for it exposes real named exports (see `cjsExportNames`).
 * @param entryFile the absolute path of the CommonJS entry file.
 * @param names the named exports to generate.
 */
export function peerEntryPlugin(entryFile: string, names: string[]): Plugin {
	return {
		name: "@endjinn/vite-plugin-publish-lib:peer-entry",
		resolveId(id) {
			// Vite resolves a lib `entry` against the root before plugins run, so match the id by suffix.
			return id.endsWith(PEER_ENTRY_ID) ? RESOLVED_PEER_ENTRY_ID : undefined;
		},
		load(id) {
			return id === RESOLVED_PEER_ENTRY_ID ? createEntrySource(entryFile, names) : undefined;
		},
	};
}

/**
 * Create the virtual entry for a CommonJS peer: it imports the CommonJS module and re-exports it as `default`
 * plus one named export per discovered name.
 */
function createEntrySource(entryFile: string, names: string[]): string {
	const lines = [`import peer from ${JSON.stringify(entryFile)};`, "export default peer;"];
	names.forEach((name, index) => {
		lines.push(`const value${String(index)} = peer[${JSON.stringify(name)}];`);
		lines.push(`export { value${String(index)} as ${JSON.stringify(name)} };`);
	});
	return lines.join("\n");
}
