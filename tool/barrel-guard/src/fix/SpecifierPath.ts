import { dirname, relative, sep } from "node:path";

/**
 * Builds the relative specifier (the bare folder, never an explicit `/index` segment) (`../calc`) under which a file reaches the barrel of another folder.
 */
export class SpecifierPath {
	public toBarrel(fromFile: string, barrelFile: string): string {
		const folder = relative(dirname(fromFile), dirname(barrelFile)).split(sep).join("/");
		const prefixed = folder.startsWith(".") ? folder : `./${folder}`;
		return prefixed;
	}
}
