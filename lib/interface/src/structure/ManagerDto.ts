import type { DataTransferObject } from "../communication";
import type { ProvidableDto } from "../injection";
import { ProviderName } from "../enumerable";

/**
 * Standard structure of serializing Managers.
 *
 * The type parameter keeps the declared item type (which may be a Providable entity type, e.g.
 * `ManagerDto<Module>`), so the inferred type stays exactly the declared data structure.
 */
export type ManagerDto<TItem extends DataTransferObject = DataTransferObject> = ProvidableDto & {
	/**
	 * Container of the serialized items.
	 */
	itemContainer: [{ uid: string; dto: TItem }];

	/**
	 * Managers instantiate their contained Providable-s using their own dto. This requires the knowledge of which
	 * Provider should be used.
	 */
	providerName: ProviderName;
};
