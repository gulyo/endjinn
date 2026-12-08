import type { PathTree } from "./PathTree";
import type { ProvidableDto } from "../injection";

export interface TreeNodeDto extends ProvidableDto {
	/**
	 * Path of the instance in the hierarchy. Last member of the path becomes the name of the TreeNode instance
	 */
	path: PathTree;
}
