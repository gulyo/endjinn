import { resolveProvider } from "@endjinn/dependency-injection";
import {
	type DTO_TYPE,
	type Engine,
	type InstructFn,
	type Instructor,
	ProviderName,
	type SystemArgs,
} from "@endjinn/interface";
import { BlockBase } from "./BlockBase";

export class EngineDefault extends BlockBase implements Engine {
	declare protected readonly _dto: Engine[typeof DTO_TYPE];
	declare public readonly [DTO_TYPE]: Engine[typeof DTO_TYPE];
	protected instructor?: Instructor;

	public constructor(dto: Engine[typeof DTO_TYPE]) {
		super(dto);
	}

	public get instruct(): InstructFn {
		throw new Error("Method not implemented.");
	}

	public override get sysArgs(): SystemArgs {
		return super.sysArgs;
	}

	public override set sysArgs(value: SystemArgs) {
		super.sysArgs = value;
		const provider = resolveProvider<Instructor>(this.sysArgs.containerProvider, ProviderName.INSTRUCTOR);
		const address = this.translateAddressProvider();
		this.instructor = provider.provide({ dto: this._dto.instructorDto, ...address });
	}
}
