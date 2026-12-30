import { SseParser } from "@endjinn/courier-network";
import { describe, expect, it } from "vitest";

describe("SseParser", () => {
	it("completes an event with an empty line", () => {
		const parser = new SseParser();
		expect(parser.parse("data: one\n")).toEqual([]);
		expect(parser.parse("\n")).toEqual(["one"]);
	});

	it("joins the data lines of an event with a newline", () => {
		expect(new SseParser().parse("data: a\ndata: b\n\n")).toEqual(["a\nb"]);
	});

	it("accepts \\n, \\r\\n and \\r line endings", () => {
		expect(new SseParser().parse("data: a\r\n\r\ndata: b\r\rdata: c\n\n")).toEqual(["a", "b", "c"]);
	});

	it("handles a CRLF split between chunks", () => {
		const parser = new SseParser();
		expect(parser.parse("data: a\r")).toEqual([]);
		expect(parser.parse("\n\r\n")).toEqual(["a"]);
	});

	it("ignores comments and the fields other than data", () => {
		expect(new SseParser().parse(": comment\nevent: x\nid: 1\nretry: 5\ndata: a\n\n")).toEqual(["a"]);
	});

	it("emits nothing for an event without data", () => {
		expect(new SseParser().parse("event: x\n\n")).toEqual([]);
	});

	it("keeps the value after the first colon and strips one leading space", () => {
		expect(new SseParser().parse('data:  {"a":"b:c"}\n\n')).toEqual([' {"a":"b:c"}']);
	});

	it("discards an event left incomplete by the end of the stream", () => {
		const parser = new SseParser();
		parser.parse("data: lost\n");
		expect(parser.flush()).toEqual([]);
		expect(parser.parse("\n")).toEqual([]);
	});
});
