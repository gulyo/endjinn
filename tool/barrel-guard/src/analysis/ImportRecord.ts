/**
 * One module reference of a source file: an `import ... from`, or an `export ... from` that points to another module.
 *
 * The goal is to carry everything needed to judge the reference (what is taken from where) and to rewrite its
 * specifier in place (character range of the string literal, quotes included).
 */
export interface ImportRecord {
	end: number;
	hasDefaultOrNamespace: boolean;
	line: number;
	names: string[];
	specifier: string;
	start: number;
	typeOnly: boolean;
}
