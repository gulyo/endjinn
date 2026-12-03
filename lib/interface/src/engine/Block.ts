import type { Providable } from "../injection";
import { type DTO_TYPE } from "../branding";
import type { TreeNodeItem } from "../structure";
import type { BlockDto } from "./BlockDto";
import type { FunctionContainer } from "./FunctionContainer";

/**
 * Block is the unit of implementing logic.
 * A Block is associated with certain Modules.
 * This set of Modules define on which data the Blocks work with / watches.
 * Based on tha watched data, the Block produces derived data, calculated with the inside logic.
 */
export interface Block<TData extends object = object, TFnContainer extends FunctionContainer = FunctionContainer>
	extends Providable, TreeNodeItem<Block<TData, TFnContainer>> {
	readonly [DTO_TYPE]: BlockDto;
	/**
	 * A container for helper functions and
	 */
	readonly fnContainer: TFnContainer;

	/**
	 * Derived data of the Block
	 */
	getData(): TData;
}
