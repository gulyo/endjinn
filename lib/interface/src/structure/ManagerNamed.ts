import type { Providable } from "../injection";
import type { Manager } from "./Manager";
import type { PathNamed } from "./PathNamed";
import type { Named } from "./Named";
import { type DTO_TYPE } from "../branding";
import type { ManagerNamedDto } from "./ManagerNamedDto";

/**
 * A special kind of manager to build hierarchies.
 */
export interface ManagerNamed<TItem extends Providable = Providable> extends Manager<TItem>, Named {
	readonly [DTO_TYPE]: ManagerNamedDto<TItem[typeof DTO_TYPE]>;

	/**
	 * Gets an item contained directly or deeper in the structure.
	 *
	 * Accepts an absolute path.
	 *
	 * As a Manager is a Providable, it might have a path itself. The path of the Manager will be considered a prefix
	 * and removed from the absolute path to retrieve the item by a relative path.
	 * @param path
	 */
	getByAbsolutePath(path: PathNamed): TItem | undefined;

	/**
	 * Gets a directly contained item
	 * @param name
	 */
	getByName(name: string): TItem | undefined;

	/**
	 * Retrieves an element from the hierarchy as current Manager was the
	 * @param path
	 */
	getByRelativePath(path: PathNamed): TItem | undefined;
}
