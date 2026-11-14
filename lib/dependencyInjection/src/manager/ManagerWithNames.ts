import { type DTO_TYPE, type ManagerNamedDto, type PathNamed, type Providable } from "@endjinn/interface";
import { ManagerDefault } from "./ManagerDefault";

export class ManagerWithNames<TItem extends Providable = Providable> extends ManagerDefault<TItem> {
	declare readonly [DTO_TYPE]: ManagerNamedDto;

	path: PathNamed;

	public constructor(dto: ManagerNamedDto) {
		super(dto);
		this.path = dto.path;
	}
}
