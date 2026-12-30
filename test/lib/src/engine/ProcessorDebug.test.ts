import { KeyProcessor } from "@endjinn/engine";
import { describe, expect, it } from "vitest";
import { createModuleCommand, createTestEngine, provideProcessor, silenceLogger } from "../support";

describe("ProcessorDebug", () => {
	it("logs the Command and reports it as processed", () => {
		const { debug } = silenceLogger();
		const command = createModuleCommand(["a"]);
		expect(provideProcessor(createTestEngine(), KeyProcessor.DEBUG).process(command)).toBe(true);
		expect(debug).toHaveBeenCalledWith(command);
	});
});
