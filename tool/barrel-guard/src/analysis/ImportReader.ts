import ts from "typescript";

import type { ImportRecord } from "./ImportRecord";

/**
 * Turns import declarations and `export ... from` declarations into {@link ImportRecord}s using the TypeScript AST.
 */
export class ImportReader {
	public read(source: ts.SourceFile, statement: ts.Statement): ImportRecord | undefined {
		if (ts.isImportDeclaration(statement) && ts.isStringLiteral(statement.moduleSpecifier)) {
			return this.fromImport(source, statement, statement.moduleSpecifier);
		}
		if (
			ts.isExportDeclaration(statement) &&
			statement.moduleSpecifier !== undefined &&
			ts.isStringLiteral(statement.moduleSpecifier)
		) {
			return this.fromExport(source, statement, statement.moduleSpecifier);
		}
		return undefined;
	}

	private fromExport(
		source: ts.SourceFile,
		declaration: ts.ExportDeclaration,
		literal: ts.StringLiteral,
	): ImportRecord {
		const names: string[] = [];
		let hasDefaultOrNamespace = declaration.exportClause === undefined;
		if (declaration.exportClause !== undefined && ts.isNamespaceExport(declaration.exportClause)) {
			hasDefaultOrNamespace = true;
		}
		if (declaration.exportClause !== undefined && ts.isNamedExports(declaration.exportClause)) {
			for (const element of declaration.exportClause.elements) {
				names.push((element.propertyName ?? element.name).text);
			}
		}
		return this.record(source, literal, names, hasDefaultOrNamespace, declaration.isTypeOnly);
	}

	private fromImport(
		source: ts.SourceFile,
		declaration: ts.ImportDeclaration,
		literal: ts.StringLiteral,
	): ImportRecord {
		const clause = declaration.importClause;
		const bindings = clause?.namedBindings;
		const names: string[] = [];
		let hasDefaultOrNamespace = clause?.name !== undefined;
		if (bindings !== undefined && ts.isNamespaceImport(bindings)) {
			hasDefaultOrNamespace = true;
		}
		if (bindings !== undefined && ts.isNamedImports(bindings)) {
			for (const element of bindings.elements) {
				names.push((element.propertyName ?? element.name).text);
			}
		}
		return this.record(
			source,
			literal,
			names,
			hasDefaultOrNamespace,
			clause?.phaseModifier === ts.SyntaxKind.TypeKeyword,
		);
	}

	private record(
		source: ts.SourceFile,
		literal: ts.StringLiteral,
		names: string[],
		hasDefaultOrNamespace: boolean,
		typeOnly: boolean,
	): ImportRecord {
		const start = literal.getStart(source);
		return {
			specifier: literal.text,
			start,
			end: literal.getEnd(),
			line: source.getLineAndCharacterOfPosition(start).line + 1,
			names,
			hasDefaultOrNamespace,
			typeOnly,
		};
	}
}
