import { LifeCycleEventType, type Module, type ProvidableConstructor, type PUid } from "@endjinn/interface";
import { MissingDomainArgsError } from "../error";
import type { DomainArgsRedux, FullState, State } from "../interface";
import { createSelector } from "@reduxjs/toolkit";
import { announceDisposing, withSource } from "@endjinn/dependency-injection";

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
		#moduleUid: PUid;
		declare public readonly dto: Module["dto"];
		protected selector?: (state: FullState) => unknown;

		public constructor(dto: Module["dto"]) {
			super(dto);
			this.#moduleUid = this.dto.path.join(" -> ") as PUid;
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
			this.selector = undefined;
			if (!args) {
				return;
			}
			this.selector = createSelector([args.selectorRoot], (state: State) => state[this.#moduleUid] as unknown);

			this.update(this.dto.content as object);
		}

		public override [Symbol.dispose]() {
			announceDisposing(this);
			if (!this.domainArgs) {
				super[Symbol.dispose]();
				return;
			}
			const {
				erase,
				store: { dispatch },
			} = this.domainArgs;
			dispatch(erase({ pUid: this.#moduleUid }));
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
			dispatch(update({ pUid: this.#moduleUid, data: content }));
			this.next({ type: LifeCycleEventType.UPDATED });
		}
	};
