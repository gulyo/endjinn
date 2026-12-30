import { EngineIsNotSetError, MissingSystemArgsError, ProvidableBase } from "@endjinn/dependency-injection";
import { ProviderName } from "@endjinn/interface";
import { describe, expect, it, vi } from "vitest";
import { createTestProviders, toPUid } from "../support";

describe("ProvidableBase", () => {
	it("takes its pUid from the dto", () => {
		expect(new ProvidableBase({ pUid: toPUid("fixed") }).pUid).toBe("fixed");
	});

	it("generates a unique pUid when the dto has none", () => {
		expect(new ProvidableBase({}).pUid).not.toBe(new ProvidableBase({}).pUid);
	});

	it("serializes to its pUid, also as string", () => {
		const item = new ProvidableBase({ pUid: toPUid("fixed") });
		expect(item.serialize()).toEqual({ pUid: toPUid("fixed") });
		expect(item.toString()).toBe(JSON.stringify({ pUid: toPUid("fixed") }));
	});

	it("throws on reading unset system arguments", () => {
		expect(() => new ProvidableBase({}).sysArgs).toThrow(MissingSystemArgsError);
	});

	it("returns the system arguments that were set", () => {
		const item = new ProvidableBase({});
		const sysArgs = { providers: createTestProviders() };
		item.sysArgs = sysArgs;
		expect(item.sysArgs).toBe(sysArgs);
	});

	it("throws on instructing without an Engine", () => {
		const item = new ProvidableBase({});
		item.sysArgs = { providers: createTestProviders() };
		expect(() => item.instruct).toThrow(EngineIsNotSetError);
	});

	it("runs the dispose handlers once", () => {
		const item = new ProvidableBase({});
		const handler = vi.fn();
		item.addDisposeHandler(handler);
		item[Symbol.dispose]();
		item[Symbol.dispose]();
		expect(handler).toHaveBeenCalledTimes(1);
	});

	it("does not run a removed dispose handler", () => {
		const item = new ProvidableBase({});
		const handler = vi.fn();
		item.removeDisposeHandler(item.addDisposeHandler(handler));
		item[Symbol.dispose]();
		expect(handler).not.toHaveBeenCalled();
	});

	it("translates addresses identically by default", () => {
		const item = new ProvidableBase({});
		expect(
			item.translateAddressProvider({ provider: ProviderName.MODULE, address: { key: "k", domain: "d" } }),
		).toEqual({
			key: "k",
			domain: "d",
		});
	});

	it("translates addresses with the override of the domain arguments", () => {
		const item = new ProvidableBase({});
		item.domainArgs = { addressProviderOverride: () => ({ key: "overridden" }) };
		expect(item.translateAddressProvider({ provider: ProviderName.MODULE })).toEqual({ key: "overridden" });
	});
});
