import ts from "typescript";

import type { ExportRecord } from "./ExportRecord";
import type { ReExportStatement } from "./ReExportStatement";

/**
 * Collects the names a statement exports, and the `export ... from` statements, using the TypeScript AST.
 */
export class ExportReader {
	public readNames(statement: ts.Statement): ExportRecord[] {
		if (ts.isExportAssignment(statement)) {
			return [{ name: "default", typeOnly: false }];
		}
		if (ts.isExportDeclaration(statement)) {
			return this.fromExportDeclaration(statement);
		}
		if (!this.isExported(statement)) {
			return [];
		}
		if (this.isDefault(statement)) {
			return [{ name: "default", typeOnly: false }];
		}
		return this.fromDeclaration(statement);
	}

	public readReExport(source: ts.SourceFile, statement: ts.Statement): ReExportStatement | undefined {
		if (!ts.isExportDeclaration(statement) || statement.moduleSpecifier === undefined) {
			return undefined;
		}
		if (!ts.isStringLiteral(statement.moduleSpecifier)) {
			return undefined;
		}
		const clause = statement.exportClause;
		const named = clause !== undefined && ts.isNamedExports(clause);
		return {
			specifier: statement.moduleSpecifier.text,
			start: statement.getStart(source),
			end: statement.getEnd(),
			typeOnly: statement.isTypeOnly,
			star: !named,
			elements: named ? clause.elements.map((element) => element.getText(source)) : [],
		};
	}

	private fromDeclaration(statement: ts.Statement): ExportRecord[] {
		if (ts.isVariableStatement(statement)) {
			return statement.declarationList.declarations.map((declaration) => ({
				name: declaration.name.getText(),
				typeOnly: false,
			}));
		}
		const typeOnly = ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement);
		const named = statement as ts.Statement & { name?: ts.Node };
		if (named.name === undefined) {
			return [];
		}
		return [{ name: named.name.getText(), typeOnly }];
	}

	private fromExportDeclaration(statement: ts.ExportDeclaration): ExportRecord[] {
		const clause = statement.exportClause;
		if (clause === undefined) {
			return [];
		}
		if (ts.isNamespaceExport(clause)) {
			return [{ name: clause.name.text, typeOnly: statement.isTypeOnly }];
		}
		return clause.elements.map((element) => ({
			name: element.name.text,
			typeOnly: statement.isTypeOnly || element.isTypeOnly,
		}));
	}

	private hasModifier(statement: ts.Statement, kind: ts.SyntaxKind): boolean {
		if (!ts.canHaveModifiers(statement)) {
			return false;
		}
		return ts.getModifiers(statement)?.some((modifier) => modifier.kind === kind) === true;
	}

	private isDefault(statement: ts.Statement): boolean {
		return this.hasModifier(statement, ts.SyntaxKind.DefaultKeyword);
	}

	private isExported(statement: ts.Statement): boolean {
		return this.hasModifier(statement, ts.SyntaxKind.ExportKeyword);
	}
}
