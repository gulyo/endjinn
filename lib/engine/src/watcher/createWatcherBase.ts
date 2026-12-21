import {
	type Alias,
	type AliasRenderableMap,
	type LifeCycleDto,
	LifeCycleEventType,
	type Observable,
	type ProvidableConstructor,
	type Renderable,
	type Subscription,
	type SystemArgs,
	type TreeNode,
	type Watcher,
} from "@endjinn/interface";
import { withSource } from "@endjinn/dependency-injection";
import { UninitializedWatcherError } from "../error";
import { filter } from "rxjs";

/**
 * Creates a Watcher constructor that extends the given TreeNode base class.
 *
 * Once `sysArgs` is set, it resolves the Renderables of `dto.aliasMap` through the Engine and subscribes to them:
 * a disposing Renderable disposes the Watcher, an updated Renderable calls `onRenderableUpdate`.
 * `onRenderableUpdate` defaults to a no-op; descendants (Renderers, Triggers) decide what to do on a change.
 *
 * The class body relies on public `Providable` members only. The returned
 * constructor is typed with the public `Watcher` contract, keeping the
 * anonymous class's protected members out of the declaration emit.
 */
export const createWatcherBase = (baseClass: ProvidableConstructor<TreeNode>): ProvidableConstructor<Watcher> =>
	class WatcherBase extends withSource(baseClass) implements Watcher {
		readonly #aliasMap: { [alias: Alias]: Renderable } = {};
		#disposed = false;
		readonly #subscriptions = new Set<Subscription>();
		declare public readonly dto: Watcher["dto"];
		declare public readonly observable: Observable<LifeCycleDto>;

		public readonly onRenderableUpdate: Watcher["onRenderableUpdate"] = () => undefined;

		public get aliasMap(): AliasRenderableMap {
			return this.#aliasMap;
		}

		public override next(payload: LifeCycleDto): void {
			super.next(payload);
		}

		/**
		 * Idempotent: releases every Renderable subscription first, so a Renderable announcing `DISPOSING` (or
		 * updating) can no longer reach a disposed Watcher.
		 */
		public override [Symbol.dispose](): void {
			if (this.#disposed) {
				return;
			}
			this.#disposed = true;
			this.next({ type: LifeCycleEventType.DISPOSING });
			this.#subscriptions.forEach((subscription) => {
				subscription.unsubscribe();
			});
			this.#subscriptions.clear();
			super[Symbol.dispose]();
		}

		public override get sysArgs(): SystemArgs {
			return super.sysArgs;
		}

		public override set sysArgs(value: SystemArgs) {
			super.sysArgs = value;
			this.#initRenderables();
		}

		#initRenderables() {
			if (!this.dto.aliasMap) {
				return;
			}
			Object.entries(this.dto.aliasMap).forEach(([alias, path]) => {
				const renderable = this.sysArgs.engine?.getRenderable(path);
				if (!renderable) {
					throw new UninitializedWatcherError();
				}
				this.#aliasMap[alias] = renderable;
				this.#subscribeToRenderable({ renderable, alias });
			});
		}

		#subscribeToRenderable({ renderable, alias }: { renderable: Renderable; alias: Alias }) {
			this.#subscriptions.add(
				renderable.observable.pipe(filter(({ type }) => type === LifeCycleEventType.DISPOSING)).subscribe(() => {
					this[Symbol.dispose]();
				}),
			);
			this.#subscriptions.add(
				renderable.observable.pipe(filter(({ type }) => type === LifeCycleEventType.UPDATED)).subscribe(() => {
					this.onRenderableUpdate({ renderable, alias });
				}),
			);
		}
	};
