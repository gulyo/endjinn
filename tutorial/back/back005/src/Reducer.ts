import { type CommandDto, type MessageDto, MessageType } from "@endjinn/interface";
import { DEFAULT_RENDERER_WEIGHT } from "@endjinn/util";
import { createQueryCommands } from "./createQueryCommands";
import { createResultsCommands } from "./createResultsCommands";
import { createSendCommands } from "./createSendCommands";

/**
 * Reduces a Message received from the Engine of step 005 into the Commands the Engine should execute. A
 * `SYSTEM_INIT` Message builds the UI in the `main` Layout: the `Query` input, the `Send` button and the `results`
 * Outlet. Other Message types need no reaction yet.
 *
 * It keeps no state: the state lives in the Modules of the Engine it controls.
 */
export class Reducer {
	/**
	 * @param message
	 * @returns The Commands to send back to the Engine; empty when the Message needs no reaction.
	 */
	public reduce(message: MessageDto): CommandDto[] {
		switch (message.type) {
			case MessageType.SYSTEM_INIT:
				return [
					...createQueryCommands(DEFAULT_RENDERER_WEIGHT),
					...createSendCommands(DEFAULT_RENDERER_WEIGHT + 1),
					...createResultsCommands(DEFAULT_RENDERER_WEIGHT + 2),
				];
			default:
				return [];
		}
	}
}
