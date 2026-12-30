import {
	ManagerDefault,
	ProvidableBase,
	TakenUidAccessInManagerError,
	UnregisteredUidAccessInManagerError,
} from "@endjinn/dependency-injection";
import { describe, expect, it, vi } from "vitest";
import { toPUid } from "../support";

const item = () => new ProvidableBase({});

describe("ManagerDefault", () => {
	it("stores and returns items by uid", () => {
		const manager = new ManagerDefault({});
		const a = item();
		manager.add({ uid: "a", item: a });
		expect(manager.get("a")).toBe(a);
		expect(manager.get("b")).toBeUndefined();
		expect(manager.get()).toBeUndefined();
	});

	it("throws when getSafe misses", () => {
		expect(() => new ManagerDefault({}).getSafe("a")).toThrow(UnregisteredUidAccessInManagerError);
	});

	it("refuses a taken uid with addSafe, but add overwrites", () => {
		const manager = new ManagerDefault({});
		manager.add({ uid: "a", item: item() });
		expect(() => {
			manager.addSafe({ uid: "a", item: item() });
		}).toThrow(TakenUidAccessInManagerError);
		const replacement = item();
		manager.add({ uid: "a", item: replacement });
		expect(manager.get("a")).toBe(replacement);
	});

	it("removes an item and reports it", () => {
		const manager = new ManagerDefault({});
		manager.add({ uid: "a", item: item() });
		expect(manager.remove("a")).toBe(true);
		expect(manager.remove("a")).toBe(false);
	});

	it("removes an item when it is disposed", () => {
		const manager = new ManagerDefault({});
		const a = item();
		manager.add({ uid: "a", item: a });
		a[Symbol.dispose]();
		expect(manager.get("a")).toBeUndefined();
	});

	it("filters and iterates the items", () => {
		const manager = new ManagerDefault({});
		const a = new ProvidableBase({ pUid: toPUid("a") });
		const b = new ProvidableBase({ pUid: toPUid("b") });
		manager.add({ uid: "a", item: a });
		manager.add({ uid: "b", item: b });
		expect(Array.from(manager.filter(({ pUid }) => pUid === "b"))).toEqual([b]);
		expect(Array.from(manager)).toEqual([
			["a", a],
			["b", b],
		]);
	});

	it("calls the on-add handler", () => {
		const manager = new ManagerDefault({});
		const handler = vi.fn();
		manager.setOnAddHandler(handler);
		const a = item();
		manager.add({ uid: "a", item: a });
		expect(handler).toHaveBeenCalledWith("a", a);
	});

	it("lets go of its items on dispose, without disposing them", () => {
		const manager = new ManagerDefault({});
		const a = item();
		const handler = vi.fn();
		a.addDisposeHandler(handler);
		manager.add({ uid: "a", item: a });
		manager[Symbol.dispose]();
		expect(manager.get("a")).toBeUndefined();
		a[Symbol.dispose]();
		expect(handler).toHaveBeenCalledTimes(1);
	});
});
