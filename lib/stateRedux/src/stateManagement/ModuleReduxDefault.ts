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
import { UninitializedProvidableProperty } from "../error";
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
	}

	get tagged(): Tagged {
		throw new Error("Not implemented.");
	}

	get uid(): string {
		throw new Error("Not implemented.");
	}
}
