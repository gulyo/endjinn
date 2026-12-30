import { MessageEnvelopeParser } from "@endjinn/courier-network";
import { describe, expect, it } from "vitest";
import { createModuleCommand, createTestEnvelope, silenceLogger } from "../support";

describe("MessageEnvelopeParser", () => {
	it("parses the JSON of an envelope", () => {
		const envelope = createTestEnvelope([createModuleCommand(["a"])]);
		expect(new MessageEnvelopeParser().parse(JSON.stringify(envelope))).toEqual(envelope);
	});

	it.each([
		["text that is not JSON", "not json"],
		["JSON without commands", JSON.stringify({ counter: 1 })],
		["JSON whose commands are not a list", JSON.stringify({ commands: "x" })],
		["JSON null", "null"],
	])("yields nothing, and logs a warning, for %s", (_, text) => {
		const { warn } = silenceLogger();
		expect(new MessageEnvelopeParser().parse(text)).toBeUndefined();
		expect(warn).toHaveBeenCalled();
	});
});
