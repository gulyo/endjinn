import type { MessageDataDto, MessageDto, RenderableDto } from "@endjinn/interface";
import type { ModuleInputPayload } from "@endjinn/kit-module-essential";

/**
 * A `RenderableDto` as sent by the `dataRelay` Trigger: extended with the current state as `content`.
 */
type RenderableWithContent = RenderableDto & { content?: ModuleInputPayload };

/**
 * Turns Messages into Markdown text. Everything displayed is extracted from the Message itself: the system
 * information from its header, the collected data from the `renderables` of a `DATA` Message.
 */
export class MessageMarkdownFormatter {
	/**
	 * Formats the Renderables of a `DATA` Message as a Markdown table: label and current value.
	 * @param message
	 */
	public formatData({ renderables }: MessageDataDto): string {
		const rows = Object.values(renderables).map((renderable) => {
			const { label, primitive } = (renderable as RenderableWithContent).content ?? {};
			return `| ${label ?? ""} | \`${String(primitive ?? "")}\` |`;
		});
		return ["| Label | Value |", "| --- | --- |", ...rows].join("\n");
	}

	/**
	 * Formats the header of a Message (Engine id, Message id, counter, time, default weight) as a Markdown list.
	 * @param message
	 */
	public formatSystem({ header }: MessageDto): string {
		return [
			`- **Engine:** \`${header.engineId}\``,
			`- **Message:** \`${header.pUid}\``,
			`- **Counter:** ${String(header.counter)}`,
			`- **Time:** ${new Date(header.timestamp).toISOString()}`,
			`- **Default weight:** ${String(header.defaultWeight)}`,
		].join("\n");
	}
}
