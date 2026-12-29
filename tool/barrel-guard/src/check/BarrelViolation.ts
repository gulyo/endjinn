/**
 * An import (or `export ... from`) that reaches into another folder without going through that folder's barrel.
 *
 * `fixable` is false when the reference cannot be rewritten safely; `reason` then says why. `missingInBarrel` lists the
 * imported names the barrel does not export yet.
 */
export interface BarrelViolation {
	barrelFile: string;
	file: string;
	fixable: boolean;
	line: number;
	missingInBarrel: string[];
	names: string[];
	reason?: string;
	specifier: string;
	targetFile: string;
}
