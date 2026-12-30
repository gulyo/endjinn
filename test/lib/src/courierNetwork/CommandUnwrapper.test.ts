import { CommandUnwrapper } from "@endjinn/courier-network";
import { describe, expect, it } from "vitest";
import { createModuleCommand, createTestEnvelope, silenceLogger } from "../support";

describe("CommandUnwrapper", () => {
	it("unwraps the envelope of a successful response", async () => {
		const envelope = createTestEnvelope([createModuleCommand(["a"])]);
		expect(await new CommandUnwrapper().unwrap(new Response(JSON.stringify(envelope)))).toEqual(envelope);
	});

	it("yields nothing for 204 No Content", async () => {
		expect(await new CommandUnwrapper().unwrap(new Response(null, { status: 204 }))).toBeUndefined();
	});

	it("yields nothing, and logs a warning, for an error status", async () => {
		const { warn } = silenceLogger();
		const response = new Response(JSON.stringify(createTestEnvelope()), { status: 500 });
		expect(await new CommandUnwrapper().unwrap(response)).toBeUndefined();
		expect(warn).toHaveBeenCalled();
	});

	it("yields nothing for a malformed body", async () => {
		silenceLogger();
		expect(await new CommandUnwrapper().unwrap(new Response("oops"))).toBeUndefined();
	});
});
