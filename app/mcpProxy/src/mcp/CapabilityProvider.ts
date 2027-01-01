import type { CapabilityContext } from "./CapabilityContext";

/**
 * Concept: a source of MCP capabilities (tools, resources, prompts) the proxy offers to its clients.
 *
 * The proxy is generic: every capability comes from a provider. The Engine provider serves the connected Engines; later
 * providers may relay tools of upstream MCP servers or serve skills, without changing the proxy itself.
 *
 * `register` runs once per MCP client session, before the session's server connects. The returned `Disposable` runs
 * when the session closes: release listeners and other resources bound to that session there.
 */
export interface CapabilityProvider {
	register(context: CapabilityContext): Disposable;
}
