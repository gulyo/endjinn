import type { DataTransferObject } from "../communication";
import type { PathTree } from "./PathTree";

export interface TreeNodeDto extends DataTransferObject {
	/**
	 * Path of the instance in the hierarchy. Last member of the path becomes the name of the TreeNode instance
	 */
	path: PathTree;
}
