// import {
// 	type DTO_TYPE,
// 	type ManagerNamed,
// 	type ManagerNamedDto,
// 	type PathNamed,
// 	type Providable,
// } from "@endjinn/interface";
// import { ManagerDefault } from "./ManagerDefault";
//
// export class ManagerWithNames<TItem extends Providable = Providable>
// 	extends ManagerDefault<TItem>
// 	implements ManagerNamed<TItem>
// {
// 	declare readonly [DTO_TYPE]: ManagerNamedDto;
//
// 	path: PathNamed;
//
// 	public constructor(dto: ManagerNamedDto) {
// 		super(dto);
// 		this.path = dto.path;
// 	}
//
// 	getByAbsolutePath(path: PathNamed): TItem | undefined {
// 		throw new Error("Method not implemented.");
// 	}
//
// 	getByName(name: string): TItem | undefined {
// 		throw new Error("Method not implemented.");
// 	}
//
// 	getByRelativePath(path: PathNamed): TItem | undefined {
// 		throw new Error("Method not implemented.");
// 	}
// }
