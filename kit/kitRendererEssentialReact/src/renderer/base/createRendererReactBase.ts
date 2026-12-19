import {
	type Alias,
	type LifeCycleDto,
	LifeCycleEventType,
	type Observable,
	type ProvidableConstructor,
	type Renderable,
	type Renderer,
	type SystemArgs,
} from "@endjinn/interface";
import type { DomainArgsReact, EnDjinnComponentProps, RendererReact, Snapshot } from "../../interface";
import { filter } from "rxjs";
import { PropsNotSetInRendererError, SnapshotNotSetInRendererError, UpdateObservableIsNotSetError } from "../../error";
import type { ReactNode } from "react";
import { createHostedRender } from "./createHostedRender";

export const createRendererReactBase = <TAlias extends Alias = Alias>(
	baseClass: ProvidableConstructor<Renderer<TAlias>>,
): ProvidableConstructor<RendererReact<TAlias>> =>
	class RendererReactBase extends baseClass implements RendererReact<TAlias> {
		#props?: EnDjinnComponentProps;
		#snapshot?: Snapshot<TAlias>;
		#updateObservable?: Observable<LifeCycleDto>;
		#updateProps = () => {
			if (!this.#updateObservable) {
				throw new UpdateObservableIsNotSetError();
			}
			this.#props = {
				...this.#props,
				...this.getSnapshot(),
				renderer: this,
				observable: this.#updateObservable,
				...this.getPropsExtra(),
			};
		};
		public getProps: () => EnDjinnComponentProps = () => {
			if (!this.#props) {
				throw new PropsNotSetInRendererError();
			}
			return this.#props;
		};

		public readonly getPropsExtra = () => ({});

		public getSnapshot = () => {
			if (!this.#snapshot) {
				throw new SnapshotNotSetInRendererError();
			}
			return this.#snapshot;
		};

		declare public readonly observable: Observable<LifeCycleDto>;

		public override onRendererUpdate = ({ renderable, alias }: { renderable: Renderable; alias: TAlias }) => {
			this.#snapshot = { ...this.#snapshot, [alias]: renderable.data } as Snapshot<TAlias>;
			this.#updateProps();
		};

		public readonly refreshSnapshot = () => {
			this.#snapshot = { ...this.getSnapshot() };
			this.#updateProps();
		};

		public override readonly render = createHostedRender(this);

		declare public readonly renderContent: () => ReactNode;

		public override get domainArgs(): DomainArgsReact | undefined {
			return super.domainArgs;
		}

		public override set domainArgs(args: DomainArgsReact | undefined) {
			super.domainArgs = args;
			if (this.#updateObservable) {
				this.#updateProps();
			}
		}

		public override get sysArgs(): SystemArgs {
			return super.sysArgs;
		}

		public override set sysArgs(value: SystemArgs) {
			super.sysArgs = value;
			this.#updateObservable = this.observable.pipe(filter(({ type }) => type === LifeCycleEventType.UPDATED));
			this.#snapshot = Object.entries(this.aliasMap).reduce(
				(res, [alias, renderable]) => ({
					...res,
					[alias]: (renderable as Renderable).data,
				}),
				{} as Snapshot<TAlias>,
			);
		}
	};
