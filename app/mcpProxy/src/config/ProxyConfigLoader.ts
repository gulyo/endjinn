import { readFileSync } from "node:fs";
import { z } from "zod";
import type { ProxyConfig } from "./ProxyConfig";

/**
 * Reads and checks the proxy's JSON configuration file (shape only; each provider factory checks its own options).
 */
export class ProxyConfigLoader {
	readonly #schema = z.object({
		providers: z.array(z.looseObject({ type: z.string().min(1) })).optional(),
	});

	/**
	 * @param path Path of the file; `undefined` means no configuration (no extra providers).
	 * @throws Error when the file cannot be read or does not match `ProxyConfig`.
	 */
	public load(path: string | undefined): ProxyConfig {
		if (!path) {
			return { providers: [] };
		}
		const result = this.#schema.safeParse(JSON.parse(readFileSync(path, "utf8")));
		if (!result.success) {
			throw new Error(`Invalid proxy configuration ${path}: ${result.error.message}`);
		}
		return result.data;
	}
}
