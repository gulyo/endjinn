import {
	MissingSystemArgsError,
	ProviderDuplicateConstructorFunctionError,
	ProviderMissingInstanceGeneratorError,
	ProviderTagged,
	TaggedDefault,
} from "@endjinn/dependency-injection";
import { ProviderName, type Tagged } from "@endjinn/interface";
import { describe, expect, it } from "vitest";
import { createTestProviders, toPUid } from "../support";

class TaggedOther extends TaggedDefault {}

const providerTagged = () => createTestProviders()[ProviderName.TAGGED];

describe("ProviderBase", () => {
	it("provides an instance of the registered constructor, initialised with the dto", () => {
		const provider = providerTagged();
		const item = provider.provide({ dto: { pUid: toPUid("tagged-1") } });
		expect(item).toBeInstanceOf(TaggedDefault);
		expect(item.pUid).toBe("tagged-1");
	});

	it("hands the system arguments of the Provider to the provided instance", () => {
		const providers = createTestProviders();
		expect(providers[ProviderName.TAGGED].provide({ dto: {} }).sysArgs.providers === providers).toBe(true);
	});

	it("provides a new instance on every call", () => {
		const provider = providerTagged();
		expect(provider.provide({ dto: {} })).not.toBe(provider.provide({ dto: {} }));
	});

	it("throws when nothing is registered at the address", () => {
		const provider = providerTagged();
		expect(() => provider.provide({ key: "missing", dto: {} })).toThrow(ProviderMissingInstanceGeneratorError);
		expect(() => provider.resolve({ key: "missing" })).toThrow(ProviderMissingInstanceGeneratorError);
	});

	it("resolves the registered constructor", () => {
		const provider = providerTagged();
		provider.register({ key: "other", constructorFn: TaggedOther });
		expect(provider.resolve({ key: "other" })).toBe(TaggedOther);
	});

	it("overwrites a registration with register", () => {
		const provider = providerTagged();
		provider.register({ key: "other", constructorFn: TaggedDefault });
		provider.register({ key: "other", constructorFn: TaggedOther });
		expect(provider.provide({ key: "other", dto: {} })).toBeInstanceOf(TaggedOther);
	});

	it("refuses to overwrite a registration with registerGuarded", () => {
		const provider = providerTagged();
		provider.registerGuarded({ key: "guarded", constructorFn: TaggedDefault });
		expect(() => {
			provider.registerGuarded({ key: "guarded", constructorFn: TaggedOther });
		}).toThrow(ProviderDuplicateConstructorFunctionError);
		expect(provider.resolve({ key: "guarded" })).toBe(TaggedDefault);
	});

	it("keeps domains apart", () => {
		const provider = providerTagged();
		provider.register({ domain: "alpha", key: "k", constructorFn: TaggedOther });
		expect(provider.resolve({ domain: "alpha", key: "k" })).toBe(TaggedOther);
		expect(() => provider.resolve({ domain: "beta", key: "k" })).toThrow(ProviderMissingInstanceGeneratorError);
	});

	it("applies the domain specific arguments to instances provided from that domain", () => {
		const provider = providerTagged();
		const onEngine = () => undefined;
		provider.setDomainSpecificArgs({ args: { onEngine } });
		expect(provider.provide({ dto: {} }).domainArgs).toEqual({ onEngine });
	});

	it("leaves the domain arguments of an instance unset when the domain has none", () => {
		expect(providerTagged().provide({ dto: {} }).domainArgs).toBeUndefined();
	});

	it("fails to provide before its own system arguments are set", () => {
		const bare = new ProviderTagged({});
		bare.register({ constructorFn: TaggedDefault });
		expect(() => bare.provide({ dto: {} })).toThrow(MissingSystemArgsError);
	});

	it("passes the dto content on to the instance (Tagged)", () => {
		const item: Tagged = providerTagged().provide({ dto: { tagContainer: ["a", "b"] } });
		expect(item.has("a")).toBe(true);
	});
});
