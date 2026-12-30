import { NdjsonParser } from "@endjinn/courier-network";
import { describe, expect, it } from "vitest";

describe("NdjsonParser", () => {
	it("returns the complete lines of a chunk", () => {
		expect(new NdjsonParser().parse('{"a":1}\n{"b":2}\n')).toEqual(['{"a":1}', '{"b":2}']);
	});

	it("buffers a line that is split between chunks", () => {
		const parser = new NdjsonParser();
		expect(parser.parse('{"a"')).toEqual([]);
		expect(parser.parse(":1}\n")).toEqual(['{"a":1}']);
	});

	it("skips empty lines and trims", () => {
		expect(new NdjsonParser().parse('\n  {"a":1}  \n\n')).toEqual(['{"a":1}']);
	});

	it("completes the last line, lacking its newline, on flush", () => {
		const parser = new NdjsonParser();
		parser.parse('{"a":1}');
		expect(parser.flush()).toEqual(['{"a":1}']);
		expect(parser.flush()).toEqual([]);
	});
});
