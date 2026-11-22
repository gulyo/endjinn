import { ModuleBase } from "@endjinn/dependency-injection";

import { type DataTransferObject, type DTO_TYPE, type Module } from "@endjinn/interface";
import { MissingDomainArgsError } from "../error";
import type { DomainArgsRedux, FullState, State } from "../interface";
import { createSelector, type Unsubscribe } from "@reduxjs/toolkit";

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
export class ModuleRedux<TContent extends DataTransferObject = DataTransferObject>
	extends ModuleBase
	implements Module<TContent>
{
	declare protected _domainArgs?: DomainArgsRedux;
	declare protected readonly _dto: ModuleRedux<TContent>[typeof DTO_TYPE];
	declare public readonly [DTO_TYPE]: Module<TContent>[typeof DTO_TYPE];
	protected selector?: (state: FullState) => TContent;

	protected unsubscribeStore?: Unsubscribe;

	public constructor(dto: Module<TContent>[typeof DTO_TYPE]) {
		super(dto);
	}

	public override get content(): TContent {
		if (!this._domainArgs || !this.selector) {
			throw new MissingDomainArgsError();
		}
		return this.selector(this._domainArgs.store.getState() as FullState);
	}

	public override set domainArgs(args: DomainArgsRedux) {
		super.domainArgs = args;
		this.unsubscribeStore?.();
		this.unsubscribeStore = args.store.subscribe(() => {
			this.source?.next(this.content);
		});
		this.selector = createSelector([args.selectorRoot], (state: State) => state[this.pUid] as TContent);

		this.update(this._dto.content);
	}

	public override [Symbol.dispose]() {
		this.unsubscribeStore?.();
		if (!this._domainArgs) {
			super[Symbol.dispose]();
			return;
		}
		const {
			erase,
			store: { dispatch },
		} = this._domainArgs;
		dispatch(erase({ pUid: this.pUid }));
		super[Symbol.dispose]();
	}

	public override update(content: Partial<TContent>) {
		if (!this._domainArgs) {
			throw new MissingDomainArgsError();
		}
		const {
			update,
			store: { dispatch },
		} = this._domainArgs;
		dispatch(update({ pUid: this.pUid, data: content }));
	}
}
