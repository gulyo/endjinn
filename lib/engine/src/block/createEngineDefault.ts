import type { PathTree, Renderable } from "@endjinn/interface";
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
import { resolveProvider } from "@endjinn/dependency-injection";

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

		public getRenderable(path: PathTree): Renderable | undefined {
			const renderableRoot = this.renderables.get(path[0]);
			if (path.length === 1) {
				return renderableRoot;
			}
			return renderableRoot?.getAbsolute(path) as Renderable | undefined;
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

		protected setUpRenderables(): void {
			const providerManager = resolveProvider<Manager<Renderable>>({
				providerName: ProviderName.MANAGER,
				containerProvider: this.sysArgs.providers,
			});
			const addressManager = this.translateAddressProvider({ provider: ProviderName.MANAGER });
			this.#renderables = providerManager.provide({
				dto: this.dto.renderables,
				...addressManager,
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
			this.setUpRenderables();
			this.setUpInstructor();
		}
	};
