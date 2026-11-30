import { ProvidableBase } from "@endjinn/dependency-injection";
import {
	type CommandDto,
	type DTO_TYPE,
	type InstructFn,
	type Instructor,
	type Processor,
	type Provider,
	ProviderName,
	type SystemArgs,
} from "@endjinn/interface";
import { ProviderProcessorIsUndefinedError } from "../error";

interface ProcessorCase {
	processor: Processor;
	weight: number;
}

export class InstructorDefault extends ProvidableBase implements Instructor {
	declare protected readonly _dto: Instructor[typeof DTO_TYPE];
	protected readonly _executeSingleCommand = (command: CommandDto) => {
		this.processors
			.map(({ processor }) => processor)
			.forEach((processor) => {
				processor.process(command);
			});
	};
	protected _instruct: InstructFn = (command: CommandDto | CommandDto[]) => {
		if (Array.isArray(command)) {
			command.forEach(this._executeSingleCommand);
		} else {
			this._executeSingleCommand(command);
		}
	};

	protected _providerProcessor?: Provider<Processor>;

	declare public readonly [DTO_TYPE]: Instructor[typeof DTO_TYPE];

	protected readonly processors: ProcessorCase[] = [];

	public constructor(dto: Instructor[typeof DTO_TYPE]) {
		super(dto);
	}

	public addProcessor(dto: Processor[typeof DTO_TYPE] | Processor[typeof DTO_TYPE][]): void {
		if (Array.isArray(dto)) {
			dto.forEach((d) => {
				this.addProcessorSingle(d);
			});
		} else {
			this.addProcessorSingle(dto);
		}
	}

	protected addProcessorSingle(dto: Processor[typeof DTO_TYPE]): void {
		const address = this.translateAddressProvider(dto);
		const processor = this.providerProcessor.provide({ dto, ...address });
		this.processors.push({ processor, weight: dto.weight ?? 0 });
		this.processors.sort(({ weight: a }, { weight: b }) => a - b);
	}

	public override get instruct(): InstructFn {
		return this._instruct;
	}

	protected get providerProcessor(): Provider<Processor> {
		if (!this._providerProcessor) {
			throw new ProviderProcessorIsUndefinedError();
		}
		return this._providerProcessor;
	}

	public override get sysArgs(): SystemArgs {
		return super.sysArgs;
	}

	public override set sysArgs(value: SystemArgs) {
		super.sysArgs = value;
		this._providerProcessor = this.sysArgs.containerProvider[ProviderName.PROCESSOR];
		this.addProcessor(this._dto.processorContainer);
	}
}
