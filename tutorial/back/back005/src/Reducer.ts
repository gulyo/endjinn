import {
	type CommandDto,
	type MessageDataDto,
	type MessageDto,
	MessageType,
	type RenderableDto,
} from "@endjinn/interface";
import type { ModuleInputPayload, ModuleOutletPayload } from "@endjinn/kit-module-essential";
import { DEFAULT_RENDERER_WEIGHT } from "@endjinn/util";
import { createGalleryCommands } from "./createGalleryCommands";
import { createOutletUpdateCommand } from "./createOutletUpdateCommand";
import { createQueryCommands } from "./createQueryCommands";
import { createResultsCommands } from "./createResultsCommands";
import { createSendCommands } from "./createSendCommands";
import { createToastCommand } from "./createToastCommand";
import type { ImageSearch } from "./ImageSearch";
import {
	GALLERY_IMAGE_COUNT,
	GALLERY_NAME_PREFIX,
	QUERY_NAME,
	RESULTS_NAME,
	SEND_ACTION,
	TOAST_CONNECTED_MESSAGE,
} from "./reducer.constant";

/**
 * A `RenderableDto` as sent by a `sendData` Renderer: extended with the current state as `content`.
 */
type RenderableWithContent<TContent> = RenderableDto & { content?: TContent };

/**
 * Reduces a Message received from the Engine of step 005 into the Commands the Engine should execute:
 *
 * - `SYSTEM_INIT` builds the UI in the `main` Layout: the `Query` input, the `Send` button and the `results` Outlet, and
 *   shows an `info` Toast (in the `toast` Renderer of the step) that the client connected;
 * - `DATA` with the action `newGalleryTopic` (the `Send` button) searches images for the text of `Query` and shows the
 *   first ones in a new gallery (a `GRID` Layout) in the `results` Outlet, labelled with the text.
 *
 * Other Messages need no reaction. It keeps no state: the state lives in the Modules of the Engine it controls (the
 * labels of the galleries arrive in the Message, in the content of the `results` Module).
 */
export class Reducer {
	readonly #imageSearch: ImageSearch;

	/**
	 * @param imageSearch the image search behind the `newGalleryTopic` action
	 */
	public constructor(imageSearch: ImageSearch) {
		this.#imageSearch = imageSearch;
	}

	/**
	 * @param message
	 * @returns The Commands to send back to the Engine; empty when the Message needs no reaction.
	 */
	public async reduce(message: MessageDto): Promise<CommandDto[]> {
		switch (message.type) {
			case MessageType.SYSTEM_INIT:
				return [
					...createQueryCommands(DEFAULT_RENDERER_WEIGHT),
					...createResultsCommands(DEFAULT_RENDERER_WEIGHT + 2),
					...createSendCommands(DEFAULT_RENDERER_WEIGHT + 1),
					createToastCommand(TOAST_CONNECTED_MESSAGE),
				];
			case MessageType.DATA:
				return message.action === SEND_ACTION ? this.#newGalleryTopic(message) : [];
			default:
				return [];
		}
	}

	async #newGalleryTopic({ header, renderables }: MessageDataDto): Promise<CommandDto[]> {
		const query = (renderables[QUERY_NAME] as RenderableWithContent<ModuleInputPayload> | undefined)?.content
			?.primitive;
		const label = typeof query === "string" ? query.trim() : "";
		if (!label) {
			return [];
		}
		const urls = await this.#imageSearch.search(label, GALLERY_IMAGE_COUNT);
		if (urls.length === 0) {
			return [];
		}
		const name = `${GALLERY_NAME_PREFIX}${String(header.counter)}`;
		const labels = (renderables[RESULTS_NAME] as RenderableWithContent<ModuleOutletPayload> | undefined)?.content
			?.rendererLabelMap;
		return [...createGalleryCommands(name, label, urls), createOutletUpdateCommand(name, label, labels)];
	}
}
