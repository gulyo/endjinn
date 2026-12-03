import type { Providable } from "../injection";
import type { ThemeDto } from "./ThemeDto";
import type { PUid } from "../PUid";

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
	readonly dto: ThemeDto;

	readonly pUid: PUid;
}
