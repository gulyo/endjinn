// import type { Manager, ManagerDto, Providable, ProviderProvideArg, Registry } from "@endjinn/interface";
// import { ProviderBase } from "./ProviderBase";
//
// export abstract class RegistryBase<
// 	TItem extends Providable,
// 	TDto extends object | undefined = undefined,
// 	TDto extends ManagerDto = ManagerDto,
// >
// 	extends ProviderBase<TItem, TDto, TDto>
// 	implements Registry<TItem, TDto>
// {
// 	public readonly manager: Manager<TItem>;
//
// 	public override provide(_: ProviderProvideArg<TDto>): TItem {
// 		throw new Error("Method not implemented.");
// 	}
// }
