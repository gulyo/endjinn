import type { MessageFrame } from "./MessageFrame";
import type { Alias } from "../../structure";
import type { RenderableDto } from "../../render";
import { MessageType } from "../../enumerable";

/**
 * Content of a set of Renderables
 */
export interface MessageDataDto extends MessageFrame {
	/**
	 * Container for the Renderable DTO-s stored by alias
	 */
	renderables: {
		[alias in Alias]: RenderableDto;
	};

	type: MessageType.DATA;
}
