import { registerProvidableConstructors } from "@endjinn/dependency-injection";
import { ProviderName } from "@endjinn/interface";
import { describe, expect, it } from "vitest";

describe("registerProvidableConstructors (dependency injection)", () => {
	it("creates the providers and hands them on with the args", () => {
		const args = registerProvidableConstructors({});
		expect(args.providers).toBeDefined();
	});

	it("builds a separate container on every call", () => {
		expect(registerProvidableConstructors({}).providers === registerProvidableConstructors({}).providers).toBe(false);
	});

	it("registers the Manager, Tagged, TreeNode and Module defaults", () => {
		const providers = registerProvidableConstructors({}).providers;
		const names = [ProviderName.MANAGER, ProviderName.TAGGED, ProviderName.TREE_NODE] as const;
		names.forEach((name) => {
			expect(providers?.[name].resolve({}), name).toBeTypeOf("function");
		});
		expect(providers?.[ProviderName.MODULE].resolve({})).toBeTypeOf("function");
	});

	it("registers into the domain it was given", () => {
		const providers = registerProvidableConstructors({ domain: "d" }).providers;
		expect(providers?.[ProviderName.MANAGER].resolve({ domain: "d" })).toBeTypeOf("function");
		expect(providers?.[ProviderName.MODULE].resolve({ domain: "d" })).toBeTypeOf("function");
	});
});
