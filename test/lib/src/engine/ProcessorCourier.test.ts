import { KeyCourier, KeyInterceptor, KeyProcessor } from "@endjinn/engine";
import {
	type Alias,
	type CommandCreateCourierDto,
	type CommandCreateInterceptorDto,
	type CommandDeleteCourierDto,
	type CommandDeleteInterceptorDto,
	CommandType,
	type InterceptorDto,
	MessageSystemWarningType,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { describe, expect, it, vi } from "vitest";
import { createTestEngine, provideProcessor } from "../support";

const createCourier = (alias: Alias, interceptors?: InterceptorDto[]) =>
	({
		...commandHeader(),
		type: CommandType.CREATE_COURIER,
		dto: { alias, key: KeyCourier.DIRECT, interceptors },
	}) satisfies CommandCreateCourierDto;

const deleteCourier = (alias: Alias) =>
	({ ...commandHeader(), type: CommandType.DELETE_COURIER, alias }) satisfies CommandDeleteCourierDto;

const createInterceptor = (courier: Alias) =>
	({
		...commandHeader(),
		type: CommandType.CREATE_INTERCEPTOR,
		courier,
		dto: { key: KeyInterceptor.STRUCTURE },
	}) satisfies CommandCreateInterceptorDto;

const deleteInterceptor = (courier: Alias, key: string = KeyInterceptor.STRUCTURE) =>
	({
		...commandHeader(),
		type: CommandType.DELETE_INTERCEPTOR,
		courier,
		address: { key },
	}) satisfies CommandDeleteInterceptorDto;

describe("ProcessorCreateCourier", () => {
	it("adds the Courier to the Engine under its alias, with the chain of its DTO", () => {
		const engine = createTestEngine();
		const command = createCourier("main", [{ key: KeyInterceptor.STRUCTURE }]);
		expect(provideProcessor(engine, KeyProcessor.CREATE_COURIER).process(command)).toBe(true);
		expect(engine.couriers.get("main")?.interceptors).toHaveLength(1);
	});

	it("warns and creates nothing when the alias is taken", () => {
		const engine = createTestEngine();
		engine.instruct(createCourier("main"));
		const original = engine.couriers.get("main");
		const transmit = vi.spyOn(engine, "transmit").mockResolvedValue();
		expect(provideProcessor(engine, KeyProcessor.CREATE_COURIER).process(createCourier("main"))).toBe(false);
		expect(engine.couriers.get("main")).toBe(original);
		expect(transmit).toHaveBeenCalledWith(
			expect.objectContaining({ warning: MessageSystemWarningType.INVALID_ALIAS, payload: "main" }),
		);
	});

	it("ignores the Commands of other types", () => {
		const engine = createTestEngine();
		expect(provideProcessor(engine, KeyProcessor.CREATE_COURIER).process(deleteCourier("main"))).toBe(false);
	});
});

describe("ProcessorDeleteCourier", () => {
	it("disposes the Courier, which leaves the Engine together with its Interceptors", () => {
		const engine = createTestEngine();
		engine.instruct(createCourier("main", [{ key: KeyInterceptor.STRUCTURE }]));
		const [interceptor] = engine.couriers.get("main")?.interceptors ?? [];
		const dispose = vi.spyOn(interceptor, Symbol.dispose);
		expect(provideProcessor(engine, KeyProcessor.DELETE_COURIER).process(deleteCourier("main"))).toBe(true);
		expect(engine.couriers.get("main")).toBeUndefined();
		expect(dispose).toHaveBeenCalledTimes(1);
	});

	it("warns when the alias leads nowhere", () => {
		const engine = createTestEngine();
		const transmit = vi.spyOn(engine, "transmit").mockResolvedValue();
		expect(provideProcessor(engine, KeyProcessor.DELETE_COURIER).process(deleteCourier("nope"))).toBe(false);
		expect(transmit).toHaveBeenCalledWith(
			expect.objectContaining({ warning: MessageSystemWarningType.INVALID_ALIAS, payload: "nope" }),
		);
	});
});

describe("ProcessorCreateInterceptor", () => {
	it("appends the Interceptor to the chain of the Courier", () => {
		const engine = createTestEngine();
		engine.instruct([createCourier("main"), createInterceptor("main")]);
		expect(provideProcessor(engine, KeyProcessor.CREATE_INTERCEPTOR).process(createInterceptor("main"))).toBe(true);
		expect(engine.couriers.get("main")?.interceptors).toHaveLength(2);
	});

	it("warns when the Courier alias leads nowhere", () => {
		const engine = createTestEngine();
		const transmit = vi.spyOn(engine, "transmit").mockResolvedValue();
		expect(provideProcessor(engine, KeyProcessor.CREATE_INTERCEPTOR).process(createInterceptor("nope"))).toBe(false);
		expect(transmit).toHaveBeenCalledWith(
			expect.objectContaining({ warning: MessageSystemWarningType.INVALID_ALIAS, payload: "nope" }),
		);
	});
});

describe("ProcessorDeleteInterceptor", () => {
	it("disposes and removes the matching Interceptors", () => {
		const engine = createTestEngine();
		engine.instruct([createCourier("main"), createInterceptor("main")]);
		const [interceptor] = engine.couriers.get("main")?.interceptors ?? [];
		const dispose = vi.spyOn(interceptor, Symbol.dispose);
		expect(provideProcessor(engine, KeyProcessor.DELETE_INTERCEPTOR).process(deleteInterceptor("main"))).toBe(true);
		expect(engine.couriers.get("main")?.interceptors).toHaveLength(0);
		expect(dispose).toHaveBeenCalledTimes(1);
	});

	it("warns when no Interceptor matches the address", () => {
		const engine = createTestEngine();
		engine.instruct(createCourier("main"));
		const transmit = vi.spyOn(engine, "transmit").mockResolvedValue();
		const command = deleteInterceptor("main", "unknown");
		expect(provideProcessor(engine, KeyProcessor.DELETE_INTERCEPTOR).process(command)).toBe(false);
		expect(transmit).toHaveBeenCalledWith(
			expect.objectContaining({ warning: MessageSystemWarningType.INVALID_ADDRESS, payload: { key: "unknown" } }),
		);
	});
});
