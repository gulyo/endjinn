import { ProcessorBase } from "./ProcessorBase";
import {
	type CommandCreateRenderableDto,
	type CommandDto,
	CommandType,
	type PathTree,
	type Renderable,
} from "@endjinn/interface";
import { resolveProvider } from "@endjinn/dependency-injection";

/**
 * Simply logs all Commands using the project logger.
 */
export class ProcessorCreateRenderable extends ProcessorBase {
	public process(command: CommandDto): boolean {
		if (![CommandType.CREATE_BLOCK, CommandType.CREATE_MODULE, CommandType.CREATE_RENDERABLE].includes(command.type)) {
			return false;
		}

		const com = command as CommandCreateRenderableDto;

		const provider = resolveProvider<Renderable>({
			containerProvider: this.sysArgs.providers,
			providerName: com.dto.providerName,
		});
		const address = this.translateAddressProvider({
			address: { domain: com.dto.domain, key: com.dto.key },
			provider: com.dto.providerName,
		});

		const renderable = provider.provide({ ...address, dto: com.dto });

		if (renderable.dto.path.length === 1) {
			this.sysArgs.engine?.addRenderable(renderable);
			return true;
		}

		const path = renderable.dto.path;
		this.sysArgs.engine?.renderables
			.getSafe(path[0])
			.getRelative(path.slice(0, -1) as PathTree)
			?.addNode(renderable);

		return true;
	}
}
