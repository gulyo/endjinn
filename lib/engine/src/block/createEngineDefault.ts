import type {
	Courier,
	EngineSnapshotDto,
	PathTree,
	Renderable,
	Renderer,
	Transmitter,
	Trigger,
} from "@endjinn/interface";
import {
	type DomainArgs,
	type Engine,
	type InstructFn,
	type Instructor,
	type Manager,
	MessageType,
	type Providable,
	type ProvidableConstructor,
	ProviderName,
	type SystemArgs,
} from "@endjinn/interface";
import {
	CourierManagerIsUndefinedError,
	RenderableManagerIsUndefinedError,
	RendererManagerIsUndefinedError,
	TriggerManagerIsUndefinedError,
	UninitializedInstructorError,
} from "../error";
import { resolveProvider } from "@endjinn/dependency-injection";
import { LifeCycleHeaderFactory, ManagerDisposer } from "../util";
import { EngineSnapshotBuilder } from "@endjinn/serialization";
import { InterceptorChain } from "../messaging";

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
		#disposer = new ManagerDisposer();
		readonly #headerFactory = new LifeCycleHeaderFactory();
		readonly #interceptorChain = new InterceptorChain();
		#renderables?: Manager<Renderable>;
		#renderers?: Manager<Renderer>;
		#triggers?: Manager<Trigger>;
		declare public readonly dto: Engine["dto"];
		protected instructor?: Instructor;

		public readonly transmit: Transmitter = async (message) => {
			await Promise.allSettled(
				Array.from(this.couriers, ([, courier]) => this.#interceptorChain.transmit(courier, message)),
			);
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

		public addTrigger(trigger: Trigger) {
			const uid = trigger.dto.path[0];
			this.#triggers?.addSafe({ uid, item: trigger });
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

		public getTrigger(path: PathTree): Trigger | undefined {
			const triggerRoot = this.triggers.get(path[0]);
			if (path.length === 1) {
				return triggerRoot;
			}
			return triggerRoot?.getAbsolute(path) as Trigger | undefined;
		}

		public override get instruct(): InstructFn {
			if (!this.instructor) {
				throw new UninitializedInstructorError();
			}
			return this.instructor.instruct;
		}

		public async ready(): Promise<void> {
			await this.transmit({ type: MessageType.SYSTEM_INIT, header: this.#headerFactory.create(this.pUid) });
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

		public async restored(): Promise<void> {
			await this.transmit({ type: MessageType.SYSTEM_RESTORED, header: this.#headerFactory.create(this.pUid) });
		}

		public override serialize(): EngineSnapshotDto {
			return new EngineSnapshotBuilder().build(this, "serialize");
		}

		protected setUpCouriers(): void {
			this.#couriers = this.#provideManager<Courier>(this.dto.couriers);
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
			this.#renderables = this.#provideManager<Renderable>(this.dto.renderables);
		}

		protected setUpRenderers(): void {
			this.#renderers = this.#provideManager<Renderer>(this.dto.renderers);
		}

		protected setUpTriggers(): void {
			this.#triggers = this.#provideManager<Trigger>(this.dto.triggers);
		}

		public override structure(): EngineSnapshotDto {
			return new EngineSnapshotBuilder().build(this, "structure");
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
			this.#commandSubscriptions.splice(0).forEach((subscription) => {
				subscription.unsubscribe();
			});
			this.#disposer.dispose(this.#couriers, this.#renderers, this.#triggers, this.#renderables);
			this.#couriers = this.#renderers = this.#triggers = this.#renderables = undefined;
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
			this.setUpTriggers();
			this.setUpCouriers();
			this.setUpInstructor();
		}

		public get triggers(): Manager<Trigger> {
			if (!this.#triggers) {
				throw new TriggerManagerIsUndefinedError();
			}
			return this.#triggers;
		}

		#provideManager<TItem extends Providable>(dto: Manager<TItem>["dto"]): Manager<TItem> {
			const providerManager = resolveProvider<Manager<TItem>>({
				providerName: ProviderName.MANAGER,
				containerProvider: this.sysArgs.providers,
			});
			const addressManager = this.translateAddressProvider({ provider: ProviderName.MANAGER });
			return providerManager.provide({ dto, ...addressManager });
		}
	};
