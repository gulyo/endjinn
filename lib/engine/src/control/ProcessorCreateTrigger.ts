import { ProcessorBase } from "./ProcessorBase";
import { type CommandDto, CommandType, type PathTree, ProviderName } from "@endjinn/interface";

/**
 * Creates a Trigger from a `CREATE_TRIGGER` Command and adds it to the Trigger forest of the Engine.
 *
 * A root Trigger goes into the Trigger Manager of the Engine, any other one becomes a child node of the Trigger at the
 * parent path.
 */
export class ProcessorCreateTrigger extends ProcessorBase {
	public process(command: CommandDto): boolean {
		if (command.type !== CommandType.CREATE_TRIGGER) {
			return false;
		}

		const address = this.translateAddressProvider({
			address: { domain: command.dto.domain, key: command.dto.key },
			provider: ProviderName.TRIGGER,
		});

		const trigger = this.sysArgs.providers[ProviderName.TRIGGER].provide({ ...address, dto: command.dto });

		if (trigger.dto.path.length === 1) {
			this.sysArgs.engine?.addTrigger(trigger);
			return true;
		}

		const path = trigger.dto.path;
		const parent = this.sysArgs.engine?.triggers.getSafe(path[0]).getRelative(path.slice(0, -1) as PathTree);
		parent?.addNode(trigger);
		return true;
	}
}
