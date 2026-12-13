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
import type { DomainArgsReact, EnDjinnComponentProps, RendererReact } from "../../interface";
import { filter } from "rxjs";
import { PropsNotSetInRendererError, UpdateObservableIsNotSetError } from "../../error";
import type { ReactNode } from "react";

export const createRendererReactBase = (
	baseClass: ProvidableConstructor<Renderer>,
): ProvidableConstructor<RendererReact> =>
	class RendererReactBase extends baseClass implements RendererReact {
		#props?: EnDjinnComponentProps;
		#snapshot: object = {};
		#updateObservable?: Observable<LifeCycleDto>;
		declare public domainArgs?: DomainArgsReact;
		public getProps: () => EnDjinnComponentProps = () => {
			if (!this.#props) {
				throw new PropsNotSetInRendererError();
			}
			return this.#props;
		};
		public readonly getPropsExtra = () => ({});

		public getSnapshot: () => object = () => this.#snapshot;

		declare public readonly observable: Observable<LifeCycleDto>;

		public override onRendererUpdate = ({ renderable, alias }: { renderable: Renderable; alias: Alias }) => {
			if (!this.#updateObservable) {
				throw new UpdateObservableIsNotSetError();
			}
			this.#snapshot = { ...this.#snapshot, [alias]: renderable.data };
			this.#props = {
				...this.#props,
				...this.getSnapshot(),
				renderer: this,
				observable: this.#updateObservable,
				...this.getPropsExtra(),
			};
		};

		declare public readonly render: () => ReactNode;

		public override get sysArgs(): SystemArgs {
			return super.sysArgs;
		}

		public override set sysArgs(value: SystemArgs) {
			super.sysArgs = value;
			this.#updateObservable = this.observable.pipe(filter(({ type }) => type === LifeCycleEventType.UPDATED));
		}
	};
