import { ProvidableBase, resolveProvider } from "@endjinn/dependency-injection";
import {
	type CommandDto,
	type DTO_TYPE,
	type InstructFn,
	type Instructor,
	type Processor,
	type Provider,
	ProviderName,
} from "@endjinn/interface";

interface ProcessorCase {
	processor: Processor;
	weight: number;
}

export class InstructorDefault extends ProvidableBase implements Instructor {
	protected _instruct: InstructFn = (command: CommandDto) => {
		this.processors
			.map(({ processor }) => processor)
			.forEach((processor) => {
				processor.process(command);
			});
	};
	declare public readonly [DTO_TYPE]: Instructor[typeof DTO_TYPE];
	protected readonly processors: ProcessorCase[] = [];

	protected readonly providerProcessor: Provider<Processor>;

	public constructor(dto: Instructor[typeof DTO_TYPE]) {
		super(dto);
		this.providerProcessor = resolveProvider<Processor>(this.sysArgs.containerProvider, ProviderName.PROCESSOR);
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

	public get instruct(): InstructFn {
		return this._instruct;
	}
}
