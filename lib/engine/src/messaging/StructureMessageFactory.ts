import { type Engine, type EngineSnapshotDto, type MessageSystemStructureDto, MessageType } from "@endjinn/interface";
import { DEFAULT_RENDERER_WEIGHT, generatePUid } from "@endjinn/util";

/**
 * Builds the `SYSTEM_STRUCTURE` Message of an Engine. Shared by the `REQUEST_STRUCTURE` Processor and the structure
 * Interceptor, so both send the same Message shape.
 */
export class StructureMessageFactory {
	/**
	 * @param engine The Engine the structure belongs to.
	 * @param structure The structure to send; defaults to `engine.structure()` (cached by the Engine).
	 */
	public create(engine: Engine, structure: EngineSnapshotDto = engine.structure()): MessageSystemStructureDto {
		return {
			type: MessageType.SYSTEM_STRUCTURE,
			structure,
			header: {
				counter: 0,
				defaultWeight: DEFAULT_RENDERER_WEIGHT,
				engineId: engine.pUid,
				pUid: generatePUid(),
				timestamp: Date.now(),
			},
		};
	}
}
