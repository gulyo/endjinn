import { ProvidableBase } from "@endjinn/dependency-injection";
import { createCourierBase, KeyCourier } from "@endjinn/engine";
import { type CommandDto, type Courier, type MessageDto, ProviderName } from "@endjinn/interface";
import { describe, expect, it, vi } from "vitest";
import {
	createModuleCommand,
	createTestEngine,
	createTestMessage,
	createTestProviders,
	silenceLogger,
} from "../support";

const provideCourier = (key: KeyCourier): Courier =>
	createTestProviders()[ProviderName.COURIER].provide({ key, dto: {} });

describe("createCourierBase", () => {
	it("forwards the transmitted Message to its own Source", async () => {
		const providers = createTestProviders();
		const Base = createCourierBase(ProvidableBase);
		const courier = new Base({});
		courier.sysArgs = { providers };
		const listener = vi.fn();
		courier.observable.subscribe(listener);
		const message = createTestMessage();
		await courier.transmit(message);
		expect(listener).toHaveBeenCalledWith(message);
	});

	it("has no Commands", () => {
		const Base = createCourierBase(ProvidableBase);
		expect(new Base({}).commands).toBeUndefined();
	});
});

describe("createCourierDirect", () => {
	it("delivers the transmitted Message to the subscribers of its observable", async () => {
		const courier = provideCourier(KeyCourier.DIRECT);
		const listener = vi.fn();
		courier.observable.subscribe(listener);
		const message = createTestMessage();
		await courier.transmit(message);
		expect(listener).toHaveBeenCalledExactlyOnceWith(message);
	});

	it("completes its observable on dispose", () => {
		const courier = provideCourier(KeyCourier.DIRECT);
		const complete = vi.fn();
		courier.observable.subscribe({ complete });
		courier[Symbol.dispose]();
		expect(complete).toHaveBeenCalledTimes(1);
	});
});

describe("createCourierDebug", () => {
	it("logs the Message and does not forward it", async () => {
		const { debug } = silenceLogger();
		const courier = provideCourier(KeyCourier.DEBUG);
		const listener = vi.fn();
		courier.observable.subscribe(listener);
		const message = createTestMessage();
		await courier.transmit(message);
		expect(debug).toHaveBeenCalledWith(message);
		expect(listener).not.toHaveBeenCalled();
	});
});

describe("Engine and Couriers", () => {
	it("transmits a Message through every added Courier", async () => {
		const engine = createTestEngine();
		const providerCourier = engine.sysArgs.providers[ProviderName.COURIER];
		const first = providerCourier.provide({ key: KeyCourier.DIRECT, dto: {} });
		const second = providerCourier.provide({ key: KeyCourier.DIRECT, dto: {} });
		const listeners = [vi.fn(), vi.fn()];
		first.observable.subscribe(listeners[0]);
		second.observable.subscribe(listeners[1]);
		engine.addCourier(first);
		engine.addCourier(second);
		const message = createTestMessage();
		await engine.transmit(message);
		listeners.forEach((listener) => {
			expect(listener).toHaveBeenCalledWith(message);
		});
	});

	it("instructs the Commands a Courier delivers", () => {
		const engine = createTestEngine();
		const subscribers: ((commands: CommandDto[]) => void)[] = [];
		const courier = engine.sysArgs.providers[ProviderName.COURIER].provide({ key: KeyCourier.DIRECT, dto: {} });
		Object.defineProperty(courier, "commands", {
			value: {
				subscribe: (next: (commands: CommandDto[]) => void) => {
					subscribers.push(next);
					return { unsubscribe: () => undefined };
				},
			},
		});
		engine.addCourier(courier);
		subscribers[0]([createModuleCommand(["fromCourier"])]);
		expect(engine.getRenderable(["fromCourier"])).toBeDefined();
	});

	it("sends the SYSTEM_INIT Message on ready", async () => {
		const engine = createTestEngine();
		const courier = engine.sysArgs.providers[ProviderName.COURIER].provide({ key: KeyCourier.DIRECT, dto: {} });
		const listener = vi.fn();
		courier.observable.subscribe(listener);
		engine.addCourier(courier);
		await engine.ready();
		const [message] = listener.mock.calls[0] as [MessageDto];
		expect(message.header.engineId).toBe(engine.pUid);
	});
});
