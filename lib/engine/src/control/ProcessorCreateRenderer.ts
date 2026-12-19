import { ProcessorBase } from "./ProcessorBase";
import {
	type CommandAssignRendererToAreaDto,
	type CommandDto,
	CommandType,
	type PathTree,
	ProviderName,
} from "@endjinn/interface";
import { isLayout } from "./typeguard";
import { commandHeader } from "@endjinn/util";

/**
 * Creates a Renderer from a `CREATE_RENDERER` Command and adds it to the Renderer forest of the Engine.
 *
 * When the parent Renderer is a Layout and the Command specifies an `area` or a `weight`,
 * an `ASSIGN_RENDERER_TO_AREA` Command is instructed to place the new Renderer inside the Layout.
 */
export class ProcessorCreateRenderer extends ProcessorBase {
	public process(command: CommandDto): boolean {
		if (command.type !== CommandType.CREATE_RENDERER) {
			return false;
		}

		const address = this.translateAddressProvider({
			address: { domain: command.dto.domain, key: command.dto.key },
			provider: ProviderName.RENDERER,
		});

		const renderer = this.sysArgs.providers[ProviderName.RENDERER].provide({ ...address, dto: command.dto });

		if (renderer.dto.path.length === 1) {
			this.sysArgs.engine?.addRenderer(renderer);
			return true;
		}

		const path = renderer.dto.path;
		const parent = this.sysArgs.engine?.renderers.getSafe(path[0]).getRelative(path.slice(0, -1) as PathTree);
		parent?.addNode(renderer);

		const { area, weight } = command;
		if (isLayout(parent) && (area !== undefined || weight !== undefined)) {
			this.sysArgs.engine?.instruct({
				...commandHeader(),
				type: CommandType.ASSIGN_RENDERER_TO_AREA,
				path,
				area,
				weight,
			} satisfies CommandAssignRendererToAreaDto);
		}

		return true;
	}
}
