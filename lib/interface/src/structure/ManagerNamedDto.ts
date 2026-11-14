import type { DataTransferObject } from "../communication";
import type { ManagerDto } from "./ManagerDto";
import type { NamedDto } from "./NamedDto";

/**
 * A Manager that is a named instance, serialized in the standard ManagerDto structure.
 */
export type ManagerNamedDto<TItem extends DataTransferObject = DataTransferObject> = ManagerDto<TItem> & NamedDto;
