import type { ProvidableDto } from "../injection";
import type { NamedDto, PathNamed } from "../structure";

/**
 * Data Transfer Object for Block.
 *
 * The `BLOCK_LABEL` branding is a deliberate phantom (non-runtime) symbol, so it is kept at the
 * type level only.
 */
export type BlockDto = ProvidableDto &
	NamedDto & {
		/**
		 * A mapping between the inner labels of the Block and actual Modules
		 */
		blockModuleMap: Record<string, PathNamed>;
	};
