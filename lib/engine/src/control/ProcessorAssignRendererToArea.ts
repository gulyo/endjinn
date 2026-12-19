import { ProcessorBase } from "./ProcessorBase";
import { type CommandDto, CommandType, type PathTree } from "@endjinn/interface";
import { isLayout } from "./typeguard";

/**
 * Assigns a Renderer to an Area of its parent Layout, on an `ASSIGN_RENDERER_TO_AREA` Command.
 * Commands whose parent Renderer is missing or is not a Layout are ignored.
 */
export class ProcessorAssignRendererToArea extends ProcessorBase {
	public process(command: CommandDto): boolean {
		if (command.type !== CommandType.ASSIGN_RENDERER_TO_AREA) {
			return false;
		}

		const { path, area, weight } = command;
		const alias = path.at(-1);
		if (path.length < 2 || alias === undefined) {
			return false;
		}

		const parent = this.sysArgs.engine?.renderers.get(path[0])?.getRelative(path.slice(0, -1) as PathTree);
		if (!isLayout(parent)) {
			return false;
		}

		parent.assignRendererToArea({ alias, area, weight });
		return true;
	}
}
