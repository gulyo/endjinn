import {
	BuilderContainerProvider,
	ContainerProvider,
	getAllProviders,
	type ProvidableBase,
	UninitializedProviderAccessError,
} from "@endjinn/dependency-injection";
import { ProviderName } from "@endjinn/interface";
import { describe, expect, it } from "vitest";

describe("ContainerProvider", () => {
	it("throws on accessing a Provider that was not set", () => {
		expect(() => new ContainerProvider()[ProviderName.ENGINE]).toThrow(UninitializedProviderAccessError);
	});
});

describe("BuilderContainerProvider", () => {
	it("sets every Provider", () => {
		const container = new BuilderContainerProvider().build();
		Object.values(ProviderName).forEach((name) => {
			expect(container[name], name).toBeDefined();
		});
	});

	it("hands the same system arguments, pointing to the container, to every Provider", () => {
		const container = new BuilderContainerProvider().build();
		Object.values(ProviderName).forEach((name) => {
			expect((container[name] as unknown as ProvidableBase).sysArgs.providers === container, name).toBe(true);
		});
	});

	it("builds independent containers", () => {
		const builder = new BuilderContainerProvider();
		expect(builder.build() === builder.build()).toBe(false);
	});
});

describe("getAllProviders", () => {
	it("returns the same container every time", () => {
		expect(getAllProviders() === getAllProviders()).toBe(true);
	});
});
