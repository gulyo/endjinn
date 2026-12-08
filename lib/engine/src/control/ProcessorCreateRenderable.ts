import { ProcessorBase } from "./ProcessorBase";
import { type CommandDto, CommandType, type Renderable } from "@endjinn/interface";
import { resolveProvider } from "@endjinn/dependency-injection";

/**
 * Simply logs all Commands using the project logger.
 */
export class ProcessorCreateRenderable extends ProcessorBase {
	public process(command: CommandDto): boolean {
		if (![CommandType.CREATE_BLOCK, CommandType.CREATE_MODULE, CommandType.CREATE_RENDERABLE].includes(command.type)) {
			return false;
		}

		const provider = resolveProvider<Renderable>({
			containerProvider: this.sysArgs.providers,
			providerName: command.dto.providerName,
		});
		const address = this.translateAddressProvider({
			address: { domain: command.dto.domain, key: command.dto.key },
			provider: command.dto.providerName,
		});

		const renderable = provider.provide({ ...address, dto: command.dto });

		if (renderable.dto.path.length === 1) {
			this.sysArgs.engine?.addRenderable(renderable);
			return true;
		}

		const path = renderable.dto.path;
		this.sysArgs.engine?.renderables.getSafe(path[0]).getRelative(path.slice(0, -1))?.addNode(renderable);

		return true;
	}
}
