import { ProvidableBase } from "@endjinn/dependency-injection";
import { type CommandDto, type Processor } from "@endjinn/interface";

export abstract class ProcessorBase extends ProvidableBase implements Processor {
	declare public readonly dto: Processor["dto"];

	public abstract process(command: CommandDto): boolean;
}
