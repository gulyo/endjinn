import type { ProviderConfig } from "../provider";
import type { RelayProviderType } from "./RelayProviderType";

/**
 * Contract of the planned skills provider: serves the skills of a folder (one `SKILL.md` per subfolder). MCP has no
 * skill primitive, so skills are planned as prompts (to invoke) and resources (to read the files).
 */
export interface SkillsRelayConfig extends ProviderConfig {
	/**
	 * Folder holding the skill subfolders, absolute or relative to the working directory of the proxy.
	 */
	directory: string;
	/**
	 * Prepended to the skill names (`<prefix>_<name>`) to avoid collisions with other providers.
	 */
	prefix?: string;
	type: RelayProviderType.SKILLS;
}
