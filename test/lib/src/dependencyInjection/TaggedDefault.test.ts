import { TaggedDefault } from "@endjinn/dependency-injection";
import { describe, expect, it } from "vitest";

describe("TaggedDefault", () => {
	it("starts with the tags of the dto", () => {
		const tagged = new TaggedDefault({ tagContainer: ["a", "b"] });
		expect(tagged.has("a")).toBe(true);
		expect(tagged.has("b")).toBe(true);
	});

	it("starts without tags when the dto has none", () => {
		expect(new TaggedDefault({}).has("a")).toBe(false);
	});

	it("adds a single tag and a list of tags", () => {
		const tagged = new TaggedDefault({});
		tagged.addTag("a");
		tagged.addTag(["b", "c"]);
		expect(["a", "b", "c"].every((tag) => tagged.has(tag))).toBe(true);
	});

	it("removes a tag", () => {
		const tagged = new TaggedDefault({ tagContainer: ["a"] });
		tagged.remove("a");
		expect(tagged.has("a")).toBe(false);
	});
});
