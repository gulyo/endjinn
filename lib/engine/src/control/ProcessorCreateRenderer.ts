import { ProcessorBase } from "./ProcessorBase";
import { type CommandDto, CommandType, type PathTree, ProviderName } from "@endjinn/interface";

/**
 * Creates a Renderer from a `CREATE_RENDERER` Command and adds it to the Renderer forest of the Engine.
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
		this.sysArgs.engine?.renderers
			.getSafe(path[0])
			.getRelative(path.slice(0, -1) as PathTree)
			?.addNode(renderer);

		return true;
	}
}
