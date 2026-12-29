import type { TextEdit } from "./TextEdit";

/**
 * Applies non-overlapping {@link TextEdit}s to a text, from the end towards the start so that positions stay valid.
 */
export class TextEditor {
	public apply(text: string, edits: TextEdit[]): string {
		let result = text;
		for (const edit of [...edits].sort((first, second) => second.start - first.start)) {
			result = result.slice(0, edit.start) + edit.text + result.slice(edit.end);
		}
		return result;
	}
}
