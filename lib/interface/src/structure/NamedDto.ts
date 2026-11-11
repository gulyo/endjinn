import type { DataTransferObject } from "../communication";
import type { PathNamed } from "./PathNamed";

export interface NamedDto extends DataTransferObject {
	/**
	 * Path of the instance in the hierarchy. Last member of the path becomes the name of the Named instance
	 */
	path: PathNamed;
}
