import type { Renderable } from "@endjinn/interface";
import {
	type Engine,
	type InstructFn,
	type Instructor,
	type Manager,
	type ProvidableConstructor,
	ProviderName,
	type SystemArgs,
} from "@endjinn/interface";
import { RenderableManagerIsUndefinedError, UninitializedInstructorError } from "../error";

/**
 * Creates an Engine constructor that extends the given TreeNode base class.
 *
 * The class body relies on public `Providable` members only. The returned
 * constructor is typed with the public `Engine` contract, keeping the
 * anonymous class's protected members out of the declaration emit.
 */
export const createEngineDefault = (baseClass: ProvidableConstructor): ProvidableConstructor<Engine> =>
	class EngineDefault extends baseClass implements Engine {
		#renderables?: Manager<Renderable>;
		declare public readonly dto: Engine["dto"];
		protected instructor?: Instructor;

		public addRenderable(renderable: Renderable) {
			const uid = renderable.dto.path[0];
			this.#renderables?.addSafe({ uid, item: renderable });
		}

		public override get instruct(): InstructFn {
			if (!this.instructor) {
				throw new UninitializedInstructorError();
			}
			return this.instructor.instruct;
		}

		public get renderables(): Manager<Renderable> {
			if (!this.#renderables) {
				throw new RenderableManagerIsUndefinedError();
			}
			return this.#renderables;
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
			super[Symbol.dispose]();
		}

		public override get sysArgs(): SystemArgs {
			return super.sysArgs;
		}

		public override set sysArgs(value: SystemArgs) {
			super.sysArgs = value;
			this.sysArgs.engine = this;
			this.setUpInstructor();
		}
	};
