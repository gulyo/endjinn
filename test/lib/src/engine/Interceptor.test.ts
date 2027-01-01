import { ProvidableBase } from "@endjinn/dependency-injection";
import { createInterceptorBase, InterceptorChain, KeyCourier } from "@endjinn/engine";
import {
	type AllProviders,
	type Interceptor,
	type MessageDto,
	MessageType,
	type ProvidableConstructor,
	ProviderName,
} from "@endjinn/interface";
import { describe, expect, it, vi } from "vitest";
import { createTestEngine, createTestMessage, silenceLogger } from "../support";

const InterceptorBase = createInterceptorBase(ProvidableBase);

const createInterceptor = (intercept: Interceptor["intercept"]): Interceptor => {
	const interceptor = new InterceptorBase({});
	Object.defineProperty(interceptor, "intercept", { value: intercept });
	return interceptor;
};

const withAction = (message: MessageDto, action: string): MessageDto => ({ ...message, action });

const registerInterceptor = (providers: AllProviders, key: string, intercept: Interceptor["intercept"]) => {
	const constructorFn = class extends InterceptorBase {
		public override intercept(message: MessageDto) {
			return intercept(message);
		}
	} as ProvidableConstructor<Interceptor>;
	providers[ProviderName.INTERCEPTOR].register({ key, constructorFn });
};

describe("createInterceptorBase", () => {
	it("passes the Message through unchanged", async () => {
		const message = createTestMessage();
		expect(await new InterceptorBase({}).intercept(message)).toEqual([message]);
	});
});

describe("InterceptorChain", () => {
	const chain = new InterceptorChain();

	it("returns the Message itself for an empty chain", async () => {
		const message = createTestMessage();
		expect(await chain.run([], message)).toEqual([message]);
	});

	it("runs the Interceptors in order, each on the output of the previous one", async () => {
		const first = createInterceptor((message) => Promise.resolve([withAction(message, "a")]));
		const second = createInterceptor((message) =>
			Promise.resolve([withAction(message, [message.action, "b"].join(""))]),
		);
		const [result] = await chain.run([first, second], createTestMessage());
		expect(result.action).toBe("ab");
	});

	it("drops the Message when an Interceptor returns nothing", async () => {
		const drop = createInterceptor(() => Promise.resolve([]));
		const after = vi.fn();
		expect(await chain.run([drop, createInterceptor(after)], createTestMessage())).toEqual([]);
		expect(after).not.toHaveBeenCalled();
	});

	it("feeds every extra Message to the next Interceptor", async () => {
		const expand = createInterceptor((message) =>
			Promise.resolve([withAction(message, "extra"), withAction(message, "original")]),
		);
		const mark = createInterceptor((message) => Promise.resolve([withAction(message, [message.action, "!"].join(""))]));
		const result = await chain.run([expand, mark], createTestMessage());
		expect(result.map(({ action }) => action)).toEqual(["extra!", "original!"]);
	});

	it("logs a failing Interceptor and passes its input on unchanged", async () => {
		const { error } = silenceLogger();
		const failing = createInterceptor(() => Promise.reject(new Error("broken")));
		const message = createTestMessage();
		expect(await chain.run([failing], message)).toEqual([message]);
		expect(error).toHaveBeenCalledTimes(1);
	});
});

describe("Courier Interceptors", () => {
	it("has no Interceptors when its DTO lists none", () => {
		const engine = createTestEngine();
		const courier = engine.sysArgs.providers[ProviderName.COURIER].provide({ key: KeyCourier.DIRECT, dto: {} });
		expect(courier.interceptors).toEqual([]);
	});

	it("builds its Interceptors from its DTO and disposes them with itself", () => {
		const engine = createTestEngine();
		const { providers } = engine.sysArgs;
		registerInterceptor(providers, "pass", (message) => Promise.resolve([message]));
		const courier = providers[ProviderName.COURIER].provide({
			key: KeyCourier.DIRECT,
			dto: { interceptors: [{ key: "pass" }, { key: "pass" }] },
		});
		const interceptors = [...(courier.interceptors ?? [])];
		expect(interceptors).toHaveLength(2);
		const disposers = interceptors.map((interceptor) => vi.spyOn(interceptor, Symbol.dispose));
		courier[Symbol.dispose]();
		disposers.forEach((disposer) => {
			expect(disposer).toHaveBeenCalledTimes(1);
		});
	});

	it("applies only the chain of the Courier it transmits through", async () => {
		const engine = createTestEngine();
		const { providers } = engine.sysArgs;
		registerInterceptor(providers, "announce", (message) =>
			Promise.resolve([{ ...message, type: MessageType.SYSTEM_WARNING } as MessageDto, message]),
		);
		const intercepted = providers[ProviderName.COURIER].provide({
			key: KeyCourier.DIRECT,
			dto: { interceptors: [{ key: "announce" }] },
		});
		const plain = providers[ProviderName.COURIER].provide({ key: KeyCourier.DIRECT, dto: {} });
		const [interceptedListener, plainListener] = [vi.fn(), vi.fn()];
		intercepted.observable.subscribe(interceptedListener);
		plain.observable.subscribe(plainListener);
		engine.addCourier(intercepted);
		engine.addCourier(plain);
		const message = createTestMessage();
		await engine.transmit(message);
		const types = interceptedListener.mock.calls.map(([item]) => (item as MessageDto).type);
		expect(types).toEqual([MessageType.SYSTEM_WARNING, MessageType.SYSTEM_INIT]);
		expect(plainListener).toHaveBeenCalledExactlyOnceWith(message);
	});
});
