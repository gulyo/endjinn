import type { ManagerDto } from "./ManagerDto";
import type { DataTransferObject } from "../communication";
import type { NamedDto } from "./NamedDto";

export interface ManagerNamedDto<TItem extends DataTransferObject = DataTransferObject>
	extends ManagerDto<TItem>, NamedDto {}
