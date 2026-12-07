import type { EngineDto } from "./EngineDto";
import type { Providable } from "../injection";

/**
 * Main orchestrator of the app
 */
export interface Engine extends Providable {
	readonly dto: EngineDto;
}
