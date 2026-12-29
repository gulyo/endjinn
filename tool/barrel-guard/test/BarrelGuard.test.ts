import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { GuardSession } from "../src/mcp";

const EXPECTED_REWRITES = 3;

describe("barrel-guard", () => {
	let root = "";

	const write = (path: string, text: string): void => {
		mkdirSync(dirname(join(root, path)), { recursive: true });
		writeFileSync(join(root, path), text);
	};
	const read = (path: string): string => readFileSync(join(root, path), "utf8");

	beforeEach(() => {
		root = mkdtempSync(join(tmpdir(), "barrel-guard-"));
		write("src/calc/Calculator.ts", "export class Calculator {}\n");
		write("src/calc/MonthRow.ts", "export interface MonthRow {\n\tmonth: number;\n}\n");
		write("src/calc/index.ts", 'export { Calculator } from "./Calculator";\n');
		write(
			"src/render/Table.ts",
			'import { Calculator } from "../calc/Calculator";\nimport type { MonthRow } from "../calc/MonthRow";\n\nexport class Table {}\n',
		);
		write("src/calc/Inner.ts", 'import { Table } from "../render/Table";\n\nexport class Inner {}\n');
	});

	afterEach(() => {
		rmSync(root, { recursive: true, force: true });
	});

	it("reports imports that bypass a barrel and the names the barrel lacks", () => {
		const violations = new GuardSession(root).barrelViolations();
		const bypass = violations.filter((violation) => violation.file.endsWith("render/Table.ts"));

		expect(bypass.map((violation) => violation.specifier)).toEqual(["../calc/Calculator", "../calc/MonthRow"]);
		expect(bypass[0]?.missingInBarrel).toEqual([]);
		expect(bypass[1]?.missingInBarrel).toEqual(["MonthRow"]);
	});

	it("does not touch files on a dry run", () => {
		const report = new GuardSession(root).fix(false);

		expect(report.applied).toBe(false);
		expect(report.rewrittenImports).toHaveLength(EXPECTED_REWRITES);
		expect(read("src/render/Table.ts")).toContain("../calc/Calculator");
	});

	it("extends the barrel with a type export and rewrites the imports", () => {
		new GuardSession(root).fix(true);

		expect(read("src/render/Table.ts")).toContain('from "../calc"');
		expect(read("src/calc/index.ts")).toContain('export type { MonthRow } from "./MonthRow";');
		expect(new GuardSession(root).barrelViolations()).toEqual([]);
	});

	it("creates a missing barrel", () => {
		write("src/util/Helper.ts", "export class Helper {}\n");
		write("src/main.ts", 'import { Helper } from "./util/Helper";\n');
		new GuardSession(root).fix(true);

		expect(read("src/util/index.ts")).toBe('export { Helper } from "./Helper";\n');
		expect(read("src/main.ts")).toBe('import { Helper } from "./util";\n');
	});

	it("flags an explicit index segment and rewrites it to the bare folder", () => {
		write("src/main.ts", 'import { Calculator } from "./calc/index";\n');
		const violations = new GuardSession(root).barrelViolations();
		const explicit = violations.filter((violation) => violation.file.endsWith("src/main.ts"));

		expect(explicit.map((violation) => violation.specifier)).toEqual(["./calc/index"]);

		new GuardSession(root).fix(true);

		expect(read("src/main.ts")).toBe('import { Calculator } from "./calc";\n');
	});

	it("allows imports of a parent folder's files", () => {
		write("src/Shared.ts", "export class Shared {}\n");
		write("src/calc/User.ts", 'import { Shared } from "../Shared";\n');
		const violations = new GuardSession(root).barrelViolations();

		expect(violations.some((violation) => violation.file.endsWith("calc/User.ts"))).toBe(false);
	});

	it("reports files with more than one export but exempts barrels and constants", () => {
		write("src/Two.ts", "export const a = 1;\nexport function b(): void {}\n");
		write("src/two.constant.ts", "export const a = 1;\nexport const b = 2;\n");
		const violations = new GuardSession(root).singleExportViolations();

		expect(violations.map((violation) => violation.exports)).toEqual([["a", "b"]]);
	});
});
