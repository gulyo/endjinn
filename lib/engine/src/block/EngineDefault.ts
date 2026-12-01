import { resolveProvider } from "@endjinn/dependency-injection";
import {
	type Bucket,
	type CommandCreateBucketDto,
	CommandType,
	type DTO_TYPE,
	type Engine,
	type InstructFn,
	type Instructor,
	type Manager,
	ProviderName,
	type SystemArgs,
} from "@endjinn/interface";
import { BlockBase } from "./BlockBase";
import { BucketsIsUndefinedError, UninitializedInstructorError } from "../error";
import { commandHeader } from "@endjinn/util";

export class EngineDefault extends BlockBase implements Engine {
	protected _buckets?: Manager<Bucket>;
	declare protected readonly _dto: Engine[typeof DTO_TYPE];
	declare public readonly [DTO_TYPE]: Engine[typeof DTO_TYPE];

	protected instructor?: Instructor;

	public constructor(dto: Engine[typeof DTO_TYPE]) {
		super(dto);
	}

	public addBucket({ uid, bucket }: { uid: string; bucket: Bucket }): void {
		this.buckets.add({ uid, item: bucket });
	}

	public get buckets(): Manager<Bucket> {
		if (!this._buckets) {
			throw new BucketsIsUndefinedError();
		}
		return this._buckets;
	}

	protected fillBuckets(): void {
		this._dto.buckets?.itemContainer?.forEach(({ uid, dto }) => {
			this.instruct({ ...commandHeader(), type: CommandType.CREATE_BUCKET, uid, dto } satisfies CommandCreateBucketDto);
		});
	}

	public override get instruct(): InstructFn {
		if (!this.instructor) {
			throw new UninitializedInstructorError();
		}
		return this.instructor.instruct;
	}

	protected setUpBuckets() {
		const providerBuckets = resolveProvider<Manager<Bucket>>({
			containerProvider: this.sysArgs.containerProvider,
			providerName: ProviderName.MANAGER,
		});
		const addressBuckets = this.translateAddressProvider({ provider: ProviderName.MANAGER });
		this._buckets = providerBuckets.provide({
			dto: {
				itemContainer: [],
			},
			...addressBuckets,
		});
		this.fillBuckets();
	}

	protected setUpInstructor() {
		const providerInstructor = this.sysArgs.containerProvider[ProviderName.INSTRUCTOR];
		const addressInstructor = this.translateAddressProvider({ provider: ProviderName.INSTRUCTOR });
		this.instructor = providerInstructor.provide({ dto: this._dto.instructor, ...addressInstructor });
	}

	public override [Symbol.dispose]() {
		for (const [_, bucket] of this._buckets ?? []) {
			bucket[Symbol.dispose]();
		}
		super[Symbol.dispose]();
	}

	public override get sysArgs(): SystemArgs {
		return super.sysArgs;
	}

	public override set sysArgs(value: SystemArgs) {
		super.sysArgs = value;
		this.sysArgs.engine = this;
		this.setUpInstructor();
		this.setUpBuckets();
	}
}
