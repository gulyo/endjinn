import { ProcessorBase } from "./ProcessorBase";
import { type CommandDto, CommandType } from "@endjinn/interface";
import { StructureMessageFactory } from "../messaging";

/**
 * Answers a `REQUEST_STRUCTURE` Command: transmits the Engine structure (`engine.structure()`, cached by the Engine)
 * in a `SYSTEM_STRUCTURE` Message through the Engine, so every Courier receives it.
 */
export class ProcessorRequestStructure extends ProcessorBase {
	readonly #factory = new StructureMessageFactory();

	public process(command: CommandDto): boolean {
		if (command.type !== CommandType.REQUEST_STRUCTURE) {
			return false;
		}

		const engine = this.sysArgs.engine;
		if (!engine) {
			return false;
		}

		void engine.transmit(this.#factory.create(engine));
		return true;
	}
}
