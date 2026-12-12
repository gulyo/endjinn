import type { CommandFrame } from "../CommandFrame";
import type { PathTree } from "../../structure";
import { AskRendererAction, CommandType } from "../../enumerable";

export interface CommandAskRendererBase extends CommandFrame {
	action: AskRendererAction;
	path: PathTree;
	type: CommandType.ASK_RENDERER;
}
