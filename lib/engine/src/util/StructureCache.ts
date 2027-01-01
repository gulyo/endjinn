import type { CommandDto, EngineSnapshotDto } from "@endjinn/interface";
import { COMMAND_TYPES_KEEPING_STRUCTURE } from "./structureCache.constant";

/**
 * Keeps the last built structure snapshot of an Engine, so `Engine.structure()` is regenerated only after a change.
 *
 * The cache is an unserializable mechanic (a derived value, rebuilt on demand), so it stays local to the Engine. The
 * Engine invalidates it when Commands that may change the structure are instructed, and when Renderables, Renderers or
 * Triggers are added directly. The returned snapshot is shared: treat it as read-only.
 */
export class StructureCache {
	#snapshot?: EngineSnapshotDto;

	/**
	 * Returns the cached snapshot, building it with `build` first when there is none.
	 * @param build Creates a fresh structure snapshot.
	 */
	public get(build: () => EngineSnapshotDto): EngineSnapshotDto {
		this.#snapshot ??= build();
		return this.#snapshot;
	}

	/**
	 * Drops the cached snapshot.
	 */
	public invalidate(): void {
		this.#snapshot = undefined;
	}

	/**
	 * Drops the cached snapshot when any of `commands` may change the structure (its type is not in
	 * `COMMAND_TYPES_KEEPING_STRUCTURE`).
	 * @param commands The instructed Command(s).
	 */
	public invalidateFor(commands: CommandDto | CommandDto[]): void {
		const list = Array.isArray(commands) ? commands : [commands];
		if (list.some(({ type }) => !COMMAND_TYPES_KEEPING_STRUCTURE.has(type))) {
			this.invalidate();
		}
	}
}
