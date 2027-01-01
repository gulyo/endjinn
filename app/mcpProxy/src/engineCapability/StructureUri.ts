import { STRUCTURE_URI_TEMPLATE } from "./engineCapability.constant";

/**
 * Builds the URI of an Engine's structure resource from `STRUCTURE_URI_TEMPLATE`.
 */
export class StructureUri {
	public create(engineId: string): string {
		return STRUCTURE_URI_TEMPLATE.replace("{engineId}", encodeURIComponent(engineId));
	}
}
