import { ProvidableBase, UninitializedProvidablePropertyError, withSource } from "@endjinn/dependency-injection";
import { LifeCycleEventType } from "@endjinn/interface";
import { describe, expect, it, vi } from "vitest";
import { createTestProviders } from "../support";

const SourceItem = withSource(ProvidableBase);

describe("withSource", () => {
	it("throws on using the Source before the system arguments are set", () => {
		const item = new SourceItem({});
		expect(() => item.observable).toThrow(UninitializedProvidablePropertyError);
		expect(() => {
			item.next({ type: LifeCycleEventType.UPDATED });
		}).toThrow(UninitializedProvidablePropertyError);
	});

	it("delivers the payloads to the subscribers of the observable", () => {
		const item = new SourceItem({});
		item.sysArgs = { providers: createTestProviders() };
		const listener = vi.fn();
		item.observable.subscribe(listener);
		item.next({ type: LifeCycleEventType.UPDATED });
		expect(listener).toHaveBeenCalledWith({ type: LifeCycleEventType.UPDATED });
	});

	it("completes the observable on dispose and runs the dispose handlers", () => {
		const item = new SourceItem({});
		item.sysArgs = { providers: createTestProviders() };
		const complete = vi.fn();
		const handler = vi.fn();
		item.observable.subscribe({ complete });
		item.addDisposeHandler(handler);
		item[Symbol.dispose]();
		expect(complete).toHaveBeenCalledTimes(1);
		expect(handler).toHaveBeenCalledTimes(1);
	});
});
