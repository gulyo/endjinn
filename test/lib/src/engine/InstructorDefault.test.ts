import { getDefaultProcessorList, KeyProcessor } from "@endjinn/engine";
import { ProviderName } from "@endjinn/interface";
import { describe, expect, it } from "vitest";
import { createModuleCommand, createTestProviders } from "../support";

const instructorWith = (processors: { key: string; weight: number }[]) => {
	const providers = createTestProviders();
	const order: string[] = [];
	processors.forEach(({ key }) => {
		providers[ProviderName.PROCESSOR].register({
			key,
			constructorFn: class {
				public readonly dto = {};
				public readonly pUid = key;
				public process(): boolean {
					order.push(key);
					return false;
				}
			} as never,
		});
	});
	const instructor = providers[ProviderName.INSTRUCTOR].provide({
		dto: { processorContainer: processors.map(({ key, weight }) => ({ address: { key }, weight })) },
	});
	return { instructor, order };
};

describe("InstructorDefault", () => {
	it("runs the Processors in the order of their weights", () => {
		const { instructor, order } = instructorWith([
			{ key: "late", weight: 20 },
			{ key: "early", weight: -1 },
			{ key: "middle", weight: 0 },
		]);
		instructor.instruct(createModuleCommand(["a"]));
		expect(order).toEqual(["early", "middle", "late"]);
	});

	it("runs every Processor on every Command of a list, in order", () => {
		const { instructor, order } = instructorWith([
			{ key: "p1", weight: 1 },
			{ key: "p2", weight: 2 },
		]);
		instructor.instruct([createModuleCommand(["a"]), createModuleCommand(["b"])]);
		expect(order).toEqual(["p1", "p2", "p1", "p2"]);
	});

	it("takes Processors added later into account", () => {
		const { instructor, order } = instructorWith([{ key: "p1", weight: 1 }]);
		instructor.addProcessor({ address: { key: "p1" }, weight: -1 });
		instructor.instruct(createModuleCommand(["a"]));
		expect(order).toEqual(["p1", "p1"]);
	});
});

describe("getDefaultProcessorList", () => {
	it("lists every default Processor with strictly increasing weights", () => {
		const list = getDefaultProcessorList();
		const weights = list.map(({ weight }) => weight ?? 0);
		expect(weights).toEqual([...weights].sort((a, b) => a - b));
		expect(new Set(weights).size).toBe(weights.length);
		expect(list.some(({ address }) => address.key === KeyProcessor.DEBUG)).toBe(false);
	});

	it("puts the debug Processor in front of the others on request", () => {
		const list = getDefaultProcessorList({ debug: true });
		expect(list[0].address.key).toBe(KeyProcessor.DEBUG);
		expect(list[0].weight).toBeLessThan(Math.min(...list.slice(1).map(({ weight }) => weight ?? 0)));
	});
});
