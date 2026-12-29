/**
 * A replacement of the character range `[start, end)` of a text.
 */
export interface TextEdit {
	end: number;
	start: number;
	text: string;
}
