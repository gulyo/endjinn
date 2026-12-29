import type { Courier, PathTree, Renderable, Renderer, Transmitter } from "@endjinn/interface";
import { DEFAULT_RENDERER_WEIGHT, generatePUid } from "@endjinn/util";
import {
	type DomainArgs,
	type Engine,
	type InstructFn,
	type Instructor,
	type Manager,
	MessageType,
	type ProvidableConstructor,
	ProviderName,
	type SystemArgs,
} from "@endjinn/interface";
import {
	CourierManagerIsUndefinedError,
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
		#commandSubscriptions: { unsubscribe(): void }[] = [];
		#couriers?: Manager<Courier>;
		#disposed = false;
		#renderables?: Manager<Renderable>;
		#renderers?: Manager<Renderer>;
		declare public readonly dto: Engine["dto"];
		protected instructor?: Instructor;

		public readonly transmit: Transmitter = async (message) => {
			await Promise.allSettled(Array.from(this.couriers, ([, courier]) => courier.transmit(message)));
		};

		public addCourier(courier: Courier) {
			this.#couriers?.addSafe({ uid: courier.pUid, item: courier });
			const subscription = courier.commands?.subscribe((commands) => {
				this.instruct(commands);
			});
			if (subscription) {
				this.#commandSubscriptions.push(subscription);
			}
		}

		public addRenderable(renderable: Renderable) {
			const uid = renderable.dto.path[0];
			this.#renderables?.addSafe({ uid, item: renderable });
		}

		public addRenderer(renderer: Renderer) {
			const uid = renderer.dto.path[0];
			this.#renderers?.addSafe({ uid, item: renderer });
		}

		public get couriers(): Manager<Courier> {
			if (!this.#couriers) {
				throw new CourierManagerIsUndefinedError();
			}
			return this.#couriers;
		}

		public override get domainArgs(): DomainArgs | undefined {
			return super.domainArgs;
		}

		public override set domainArgs(args: DomainArgs | undefined) {
			super.domainArgs = args;
			args?.onEngine?.(this);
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

		public async ready(): Promise<void> {
			await this.transmit({
				type: MessageType.SYSTEM_INIT,
				header: {
					counter: 0,
					defaultWeight: DEFAULT_RENDERER_WEIGHT,
					engineId: this.pUid,
					pUid: generatePUid(),
					timestamp: Date.now(),
				},
			});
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

		protected setUpCouriers(): void {
			const providerManager = resolveProvider<Manager<Courier>>({
				providerName: ProviderName.MANAGER,
				containerProvider: this.sysArgs.providers,
			});
			const addressManager = this.translateAddressProvider({ provider: ProviderName.MANAGER });
			this.#couriers = providerManager.provide({
				dto: this.dto.couriers,
				...addressManager,
			});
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

		/**
		 * Idempotent cascade: the Command subscriptions of the Couriers end first, then the Couriers, then Renderers (they subscribe to Renderables), then the Renderables, then the
		 * Managers holding them and the Instructor, and finally the base class. Items are snapshotted before disposal
		 * because their dispose handlers remove them from the Managers.
		 */
		public override [Symbol.dispose]() {
			if (this.#disposed) {
				return;
			}
			this.#disposed = true;
			this.#commandSubscriptions.forEach((subscription) => {
				subscription.unsubscribe();
			});
			this.#commandSubscriptions = [];
			this.#disposeManager(this.#couriers);
			this.#disposeManager(this.#renderers);
			this.#disposeManager(this.#renderables);
			this.#couriers = undefined;
			this.#renderers = undefined;
			this.#renderables = undefined;
			this.instructor?.[Symbol.dispose]();
			this.instructor = undefined;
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
			this.setUpCouriers();
			this.setUpInstructor();
		}

		#disposeManager(manager?: Manager): void {
			if (!manager) {
				return;
			}
			Array.from(manager).forEach(([, item]) => {
				item[Symbol.dispose]();
			});
			manager[Symbol.dispose]();
		}
	};
