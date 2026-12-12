import type { PathTree, Renderable, Renderer } from "@endjinn/interface";
import {
	type Engine,
	type InstructFn,
	type Instructor,
	type Manager,
	type ProvidableConstructor,
	ProviderName,
	type SystemArgs,
} from "@endjinn/interface";
import {
	RenderableManagerIsUndefinedError,
	RendererManagerIsUndefinedError,
	UninitializedInstructorError,
} from "../error";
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
		#renderers?: Manager<Renderer>;
		declare public readonly dto: Engine["dto"];
		protected instructor?: Instructor;

		public addRenderable(renderable: Renderable) {
			const uid = renderable.dto.path[0];
			this.#renderables?.addSafe({ uid, item: renderable });
		}

		public addRenderer(renderer: Renderer) {
			const uid = renderer.dto.path[0];
			this.#renderers?.addSafe({ uid, item: renderer });
		}

		public getRenderable(path: PathTree): Renderable | undefined {
			const renderableRoot = this.renderables.get(path[0]);
			if (path.length === 1) {
				return renderableRoot;
			}
			return renderableRoot?.getAbsolute(path) as Renderable | undefined;
		}

		public getRenderer(path: PathTree): Renderer | undefined {
			const rendererRoot = this.renderers.get(path[0]);
			if (path.length === 1) {
				return rendererRoot;
			}
			return rendererRoot?.getAbsolute(path) as Renderer | undefined;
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

		public get renderers(): Manager<Renderer> {
			if (!this.#renderers) {
				throw new RendererManagerIsUndefinedError();
			}
			return this.#renderers;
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

		protected setUpRenderers(): void {
			const providerManager = resolveProvider<Manager<Renderer>>({
				providerName: ProviderName.MANAGER,
				containerProvider: this.sysArgs.providers,
			});
			const addressManager = this.translateAddressProvider({ provider: ProviderName.MANAGER });
			this.#renderers = providerManager.provide({
				dto: this.dto.renderers,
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
			this.setUpRenderers();
			this.setUpInstructor();
		}
	};
