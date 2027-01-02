import type { EngineSnapshotDto, MessageDto } from "@endjinn/interface";

/**
 * What the panel knows about one Engine of the inspected page.
 */
export interface EngineEntry {
	/**
	 * The last `MESSAGE_LOG_LIMIT` Messages, oldest first.
	 */
	readonly messages: readonly MessageDto[];
	/**
	 * The Engine's `pUid` (or `UNKNOWN_ENGINE`).
	 */
	readonly pUid: string;
	/**
	 * The structure of the last `SYSTEM_STRUCTURE` Message, if one arrived.
	 */
	readonly structure?: EngineSnapshotDto;
}
