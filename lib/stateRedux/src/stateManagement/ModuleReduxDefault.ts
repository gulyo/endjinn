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
import type { DomainArgsRedux } from "../interface";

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
	declare _domainArgs?: DomainArgsRedux;

	declare _dto: ModuleReduxDefault<TContent>[typeof DTO_TYPE];
	protected _tagged?: Tagged;
	declare readonly [DTO_TYPE]: Module<TContent>[typeof DTO_TYPE];

	protected source?: Source<TContent>;

	public constructor(dto: Module<TContent>[typeof DTO_TYPE]) {
		super(dto);
	}

	get observable(): Observable<TContent> {
		if (!this.source) {
			throw new UninitializedProvidableProperty();
		}
		return this.source.observable;
	}

	public override set sysArgs(value: SystemArgs) {
		super.sysArgs = value;
		const address = this.translateAddressProvider();
		this.source = this.sysArgs.containerProvider[ProviderName.SOURCE].provide({ dto: {}, ...address });
		this._tagged = this.sysArgs.containerProvider[ProviderName.TAGGED].provide({ dto: this._dto.tagged, ...address });
	}

	get tagged(): Tagged {
		if (!this._tagged) {
			throw new UninitializedProvidableProperty();
		}
		return this._tagged;
	}

	get uid(): string {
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
