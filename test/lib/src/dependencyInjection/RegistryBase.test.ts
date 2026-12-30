import { type Module, ProviderName } from "@endjinn/interface";
import { describe, expect, it } from "vitest";
import { createTestProviders, toPUid } from "../support";

const moduleDto = (path: [string, ...string[]]): Module["dto"] => ({
	path,
	content: {},
	providerName: ProviderName.MODULE,
});

describe("RegistryBase (RegistryModule)", () => {
	it("registers every provided item in its Manager under the item's pUid", () => {
		const registry = createTestProviders()[ProviderName.MODULE];
		const item = registry.provide({ dto: { ...moduleDto(["a"]), pUid: toPUid("module-a") } });
		expect(registry.manager.get(toPUid("module-a"))).toBe(item);
	});

	it("creates its Manager once", () => {
		const registry = createTestProviders()[ProviderName.MODULE];
		expect(registry.manager).toBe(registry.manager);
	});

	it("drops a disposed item from its Manager", () => {
		const registry = createTestProviders()[ProviderName.MODULE];
		const item = registry.provide({ dto: { ...moduleDto(["a"]), pUid: toPUid("module-a") } });
		item[Symbol.dispose]();
		expect(registry.manager.get(toPUid("module-a"))).toBeUndefined();
	});

	it("gives the provided item the system arguments", () => {
		const providers = createTestProviders();
		expect(providers[ProviderName.MODULE].provide({ dto: moduleDto(["a"]) }).sysArgs.providers === providers).toBe(
			true,
		);
	});
});
