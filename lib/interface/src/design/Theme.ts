import type { Providable } from "../injection";
import type { ThemeDto } from "./ThemeDto";
import type { PUid } from "../PUid";
import type { DataTransferObject } from "../communication";

/**
 * A full set of CssVariables with values.
 *
 * This is a run-time tool for setting up CSS variables on a DOM element.
 */
export interface Theme extends Providable, ThemeDto {
	/**
	 * Applies all CSS variables to the given DOM element
	 * @param elem
	 */
	applyToDom(elem: HTMLElement): void;
	readonly dto: Partial<ThemeDto> & DataTransferObject;
	/**
	 * Themes should be self-contained with the option of overriding the fallBack values
	 */
	readonly fallBackDto: ThemeDto;

	readonly pUid: PUid;
}
