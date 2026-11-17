// import { ProvidableBase } from "@endjinn/dependency-injection";
//
// import {
// 	type DataTransferObject,
// 	type DTO_TYPE,
// 	type Module,
// 	type Observable,
// 	ProviderName,
// 	type SystemArgs,
// 	type Tagged,
// } from "@endjinn/interface";
//
// /**
//  * This is a default Module implementation.
//  * In theory, this would work on any payload.
//  * However, it is strongly recommended to register strictly typed Module variants - benefits:
//  *  - editor support during development
//  *  - type security
//  *  - support for validation
//  *
//  * Note: EnDjinn validation permits using extra properties - sending undescribed data to the system is permitted.
//  */
// export class ModuleReduxDefault<TContent extends DataTransferObject = DataTransferObject>
// 	extends ProvidableBase
// 	implements Module<TContent>
// {
// 	declare readonly [DTO_TYPE]: Module<TContent>[typeof DTO_TYPE];
// 	observable: Observable<TContent>;
// 	tagged: Tagged;
// 	uid: string;
//
// 	public constructor(dto: Module<TContent>[typeof DTO_TYPE]) {
// 		super(dto);
// 	}
//
// 	public override set sysArgs(value: SystemArgs) {
// 		super.sysArgs = value;
// 		this.sysArgs.containerProvider[ProviderName.SOURCE].provide({ dto: {} });
// 	}
// }
