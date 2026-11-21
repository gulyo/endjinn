import { ProvidableBase } from "@endjinn/dependency-injection";

import {
	type DataTransferObject,
	type DTO_TYPE,
	type Module,
	type Observable,
	ProviderName,
	type Source,
	type SystemArgs,
	type Tagged,
} from "@endjinn/interface";
import { MissingDomainArgsError, UninitializedProvidableProperty } from "../error";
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
export class ModuleReduxDefault<TContent extends DataTransferObject = DataTransferObject>
	extends ProvidableBase
	implements Module<TContent>
{
	declare protected _domainArgs?: DomainArgsRedux;
	declare protected readonly _dto: ModuleReduxDefault<TContent>[typeof DTO_TYPE];
	protected _tagged?: Tagged;
	declare readonly [DTO_TYPE]: Module<TContent>[typeof DTO_TYPE];
	protected selector?: (state: FullState) => TContent;

	protected source?: Source<TContent>;

	protected unsubscribeStore?: Unsubscribe;

	public constructor(dto: Module<TContent>[typeof DTO_TYPE]) {
		super(dto);
	}

	public get content(): TContent {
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

	public get observable(): Observable<TContent> {
		if (!this.source) {
			throw new UninitializedProvidableProperty();
		}
		return this.source.observable;
	}

	public override [Symbol.dispose]() {
		this.unsubscribeStore?.();
		super[Symbol.dispose]();
	}

	public override get sysArgs(): SystemArgs {
		return super.sysArgs;
	}

	public override set sysArgs(value: SystemArgs) {
		super.sysArgs = value;
		const address = this.translateAddressProvider();
		this.source = this.sysArgs.containerProvider[ProviderName.SOURCE].provide({ dto: {}, ...address });
		this._tagged = this.sysArgs.containerProvider[ProviderName.TAGGED].provide({ dto: this._dto.tagged, ...address });
	}

	public get tagged(): Tagged {
		if (!this._tagged) {
			throw new UninitializedProvidableProperty();
		}
		return this._tagged;
	}

	public get uid(): string {
		return this._dto.uid ?? this.pUid;
	}

	public update(content: Partial<TContent>) {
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
