import { LifeCycleEventType, type Module, type ProvidableConstructor } from "@endjinn/interface";
import { MissingDomainArgsError } from "../error";
import type { DomainArgsRedux, FullState, State } from "../interface";
import { createSelector, type Unsubscribe } from "@reduxjs/toolkit";
import { withSource } from "@endjinn/dependency-injection";

/**
 * This is a default Module implementation.
 * In theory, this would work on any payload.
 * However, it is strongly recommended to register strictly typed Module variants - benefits:
 *  - editor support during development
 *  - type security
 *  - support for validation
 *
 * Note: EnDjinn validation permits using extra properties - sending undescribed data to the system is permitted.
 */
export const createModuleRedux = (baseClass: ProvidableConstructor<Module>): ProvidableConstructor<Module> =>
	class ModuleRedux extends withSource(baseClass) implements Module {
		declare public readonly dto: Module["dto"];
		protected selector?: (state: FullState) => unknown;
		protected unsubscribeStore?: Unsubscribe;

		public constructor(dto: Module["dto"]) {
			super(dto);
		}

		public override get data(): unknown {
			if (!this.domainArgs || !this.selector) {
				throw new MissingDomainArgsError();
			}
			return this.selector(this.domainArgs.store.getState() as FullState);
		}

		public override get domainArgs(): DomainArgsRedux | undefined {
			return super.domainArgs as DomainArgsRedux | undefined;
		}

		public override set domainArgs(args: DomainArgsRedux | undefined) {
			super.domainArgs = args;
			this.unsubscribeStore?.();
			this.selector = undefined;
			if (!args) {
				return;
			}
			this.unsubscribeStore = args.store.subscribe(() => {
				this.next(LifeCycleEventType.UPDATED);
			});
			this.selector = createSelector([args.selectorRoot], (state: State) => state[this.pUid] as unknown);

			this.update(this.dto.content as object);
		}

		public override [Symbol.dispose]() {
			this.unsubscribeStore?.();
			if (!this.domainArgs) {
				super[Symbol.dispose]();
				return;
			}
			const {
				erase,
				store: { dispatch },
			} = this.domainArgs;
			dispatch(erase({ pUid: this.pUid }));
			this.next({ type: LifeCycleEventType.DISPOSING });
			super[Symbol.dispose]();
		}

		public override update(content: object) {
			if (!this.domainArgs) {
				throw new MissingDomainArgsError();
			}
			const {
				update,
				store: { dispatch },
			} = this.domainArgs;
			dispatch(update({ pUid: this.pUid, data: content }));
			this.next({ type: LifeCycleEventType.UPDATED });
		}
	};
