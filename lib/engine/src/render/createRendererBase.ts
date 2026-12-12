import {
	type Alias,
	type LifeCycleDto,
	LifeCycleEventType,
	type Observable,
	type ProvidableConstructor,
	type Renderable,
	type Renderer,
	type Subscription,
	type SystemArgs,
	type TreeNode,
} from "@endjinn/interface";
import { withSource } from "@endjinn/dependency-injection";
import { UninitializedRendererError } from "../error";
import { filter } from "rxjs";

/**
 * Creates a Renderer constructor that extends the given TreeNode base class.
 *
 * The class body relies on public `Providable` members only. The returned
 * constructor is typed with the public `Renderer` contract, keeping the
 * anonymous class's protected members out of the declaration emit.
 *
 * `render` defaults to a no-op; concrete renderers (e.g. UI kits) replace it with the function that triggers a re-render.
 */
export const createRendererBase = (baseClass: ProvidableConstructor<TreeNode>): ProvidableConstructor<Renderer> =>
	class RendererBase extends withSource(baseClass) implements Renderer {
		readonly #aliasMap: { [alias: Alias]: Renderable } = {};
		readonly #subscriptions = new Set<Subscription>();
		declare public readonly dto: Renderer["dto"];
		public readonly getSnapshot = (): object => ({});

		declare public readonly observable: Observable<LifeCycleDto>;

		public readonly render = (): unknown => undefined;

		public readonly updateSnapshot = () => ({});

		public get aliasMap(): { [alias: Alias]: Renderable } {
			return this.#aliasMap;
		}

		public override next(payload: LifeCycleDto): void {
			super.next(payload);
		}

		public override get sysArgs(): SystemArgs {
			return super.sysArgs;
		}

		public override set sysArgs(value: SystemArgs) {
			super.sysArgs = value;
			this.initRenderables();
			this.updateSnapshot();
		}

		private initRenderables() {
			if (!this.dto.aliasMap) {
				return;
			}
			Object.entries(this.dto.aliasMap).forEach(([alias, path]) => {
				const renderable = this.sysArgs.engine?.getRenderable(path);
				if (!renderable) {
					throw new UninitializedRendererError();
				}
				this.#aliasMap[alias] = renderable;
				this.subscribeToRenderable(renderable);
			});
		}

		private subscribeToRenderable(renderable: Renderable) {
			this.#subscriptions.add(
				renderable.observable
					.pipe(filter(({ type }) => type === LifeCycleEventType.DISPOSING))
					.subscribe(() => this[Symbol.dispose]),
			);
			this.#subscriptions.add(
				renderable.observable.pipe(filter(({ type }) => type === LifeCycleEventType.UPDATED)).subscribe(() => {
					this.updateSnapshot();
					this.next({ type: LifeCycleEventType.UPDATED });
				}),
			);
		}
	};
