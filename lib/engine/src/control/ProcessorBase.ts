import { ProvidableBase } from "@endjinn/dependency-injection";
import { type CommandDto, type DTO_TYPE, type Processor } from "@endjinn/interface";

export abstract class ProcessorBase extends ProvidableBase implements Processor {
	declare protected readonly _dto: Processor[typeof DTO_TYPE];
	declare public readonly [DTO_TYPE]: Processor[typeof DTO_TYPE];

	public abstract process(command: CommandDto): boolean;
}
