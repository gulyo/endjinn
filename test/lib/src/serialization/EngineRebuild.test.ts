import { getDefaultProcessorList } from "@endjinn/engine";
import {
	type CommandDto,
	CommandType,
	type Courier,
	type Engine,
	type LayoutAreasDto,
	type MessageDto,
	MessageType,
	ProviderName,
} from "@endjinn/interface";
import { EngineBuilder } from "@endjinn/serialization";
import { commandHeader } from "@endjinn/util";
import { describe, expect, it, vi } from "vitest";
import { createModuleCommand, createTestEngine, createTestProviders, TEST_LAYOUT_KEY, toPUid } from "../support";

describe("EngineBuilder", () => {
	const rendererCommand = (path: string[], location: { area?: string; weight?: number } = {}): CommandDto => ({
		...commandHeader(),
		type: CommandType.CREATE_RENDERER,
		dto: { path: path as [string, ...string[]], ...(path.length === 1 ? { key: TEST_LAYOUT_KEY } : {}) },
		...location,
	});

	const areasOf = (engine: Engine) =>
		(engine.getRenderer(["layout"])?.structure() as { areas?: LayoutAreasDto } | undefined)?.areas;

	const layoutCommands = (): CommandDto[] => [
		rendererCommand(["layout"]),
		rendererCommand(["layout", "a"], { area: "main", weight: 2 }),
		rendererCommand(["layout", "b"], { area: "side" }),
		rendererCommand(["layout", "c"], { area: "main", weight: 1 }),
		rendererCommand(["layout", "d"]),
	];

	const buildOriginal = () => {
		const engine = createTestEngine();
		engine.instruct([
			createModuleCommand(["m"], { a: 1 }),
			createModuleCommand(["m", "child"], { b: 2 }),
			{
				...commandHeader(),
				type: CommandType.CREATE_BLOCK,
				dto: { path: ["b"], content: { x: 1 }, providerName: ProviderName.BLOCK },
			},
			{ ...commandHeader(), type: CommandType.CREATE_RENDERER, dto: { path: ["r"], aliasMap: { content: ["m"] } } },
			{
				...commandHeader(),
				type: CommandType.CREATE_RENDERER,
				dto: { path: ["r", "inner"], aliasMap: { content: ["m", "child"] } },
			},
			...layoutCommands(),
		]);
		engine.getRenderable(["m"])?.update?.({ c: 3 });
		return engine;
	};

	const spyCourier = () => ({
		addDisposeHandler: () => toPUid("handler"),
		dto: {},
		pUid: toPUid("spy-courier"),
		transmit: vi.fn((_message: MessageDto) => Promise.resolve()),
	});

	const rebuild = (engine: Engine, setup?: (restored: Engine) => void) =>
		new EngineBuilder(createTestProviders()).build({
			engine: {
				dto: {
					instructor: { processorContainer: getDefaultProcessorList() },
					couriers: {},
					renderables: {},
					renderers: {},
					triggers: {},
				},
			},
			setup,
			snapshot: engine.serialize(),
		});

	it("snapshot -> rebuild -> snapshot gives an identical result", async () => {
		const original = buildOriginal();
		const restored = await rebuild(original);
		expect(restored).not.toBe(original);
		expect(restored.serialize()).toEqual(original.serialize());
		expect(restored.structure()).toEqual(original.structure());
	});

	it("restores the Areas of a Layout: the area, weight and order of every child Renderer", async () => {
		const original = buildOriginal();
		const areas = areasOf(original);
		expect(areas).toEqual({
			main: [
				{ alias: "a", weight: 2 },
				{ alias: "c", weight: 1 },
			],
			side: [{ alias: "b" }],
		});
		const restored = await rebuild(original);
		expect(areasOf(restored)).toEqual(areas);
		expect(restored.getRenderer(["layout", "d"])).toBeDefined();
	});

	it("restores the pUids and the live payloads", async () => {
		const original = buildOriginal();
		const restored = await rebuild(original);
		expect(restored.pUid).toBe(original.pUid);
		expect(restored.getRenderable(["m", "child"])?.pUid).toBe(original.getRenderable(["m", "child"])?.pUid);
		expect(restored.getRenderable(["m"])?.serialize()).toMatchObject({ content: { a: 1, c: 3 } });
	});

	it("runs the setup hook before the Commands and transmits SYSTEM_RESTORED, not SYSTEM_INIT", async () => {
		const courier = spyCourier();
		const renderablesAtSetup: number[] = [];
		const restored = await rebuild(buildOriginal(), (engine) => {
			renderablesAtSetup.push(Array.from(engine.renderables).length);
			engine.addCourier(courier as unknown as Courier);
		});
		expect(renderablesAtSetup).toEqual([0]);
		expect(courier.transmit).toHaveBeenCalledTimes(1);
		const [message] = courier.transmit.mock.calls[0];
		expect(message.type).toBe(MessageType.SYSTEM_RESTORED);
		expect(message.header.engineId).toBe(restored.pUid);
	});
});
