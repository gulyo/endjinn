import { resolveProvider } from "@endjinn/dependency-injection";
import {
	type Block,
	type Bucket,
	type CommandCreateBucketDto,
	CommandType,
	type Engine,
	type InstructFn,
	type Instructor,
	type Manager,
	type ProvidableConstructor,
	ProviderName,
	type SystemArgs,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { BucketsIsUndefinedError, UninitializedInstructorError } from "../error";

/**
 * Creates an Engine constructor that extends the given TreeNode base class.
 *
 * The class body relies on public `Providable` members only. The returned
 * constructor is typed with the public `Engine` contract, keeping the
 * anonymous class's protected members out of the declaration emit.
 */
export const createEngineDefault = <TData extends object = object>(
	baseClass: ProvidableConstructor<Block<TData>>,
): ProvidableConstructor<Engine<TData>> =>
	class EngineDefault extends baseClass implements Engine {
		protected _buckets?: Manager<Bucket>;
		declare public readonly dto: Engine["dto"];

		protected instructor?: Instructor;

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
			this.dto.buckets?.itemContainer?.forEach(({ uid, dto }) => {
				this.instruct({
					...commandHeader(),
					type: CommandType.CREATE_BUCKET,
					uid,
					dto,
				} satisfies CommandCreateBucketDto);
			});
		}

		public override get instruct(): InstructFn {
			if (!this.instructor) {
				throw new UninitializedInstructorError();
			}
			return this.instructor.instruct;
		}

		protected setUpBuckets(): void {
			const providerBuckets = resolveProvider<Manager<Bucket>>({
				containerProvider: this.sysArgs.providers,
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

		protected setUpInstructor(): void {
			const providerInstructor = this.sysArgs.providers[ProviderName.INSTRUCTOR];
			const addressInstructor = this.translateAddressProvider({ provider: ProviderName.INSTRUCTOR });
			this.instructor = providerInstructor.provide({
				dto: this.dto.instructor,
				...addressInstructor,
			});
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
	};
