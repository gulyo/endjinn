/**
 * Provider types reserved for the planned relays. No factory is registered for them yet: a configuration using them
 * fails at proxy start with `UnknownProviderTypeError`.
 */
export enum RelayProviderType {
	/**
	 * Relays the tools (and resources, prompts) of an upstream MCP server; see `McpServerRelayConfig`.
	 */
	MCP_SERVER = "mcpServer",
	/**
	 * Serves a folder of skills; see `SkillsRelayConfig`.
	 */
	SKILLS = "skills",
}
