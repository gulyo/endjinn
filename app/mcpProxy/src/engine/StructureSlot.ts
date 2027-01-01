import type { EngineSnapshotDto } from "@endjinn/interface";

/**
 * The latest structure an Engine sent (`SYSTEM_STRUCTURE`). Readers may wait for the next one.
 */
export class StructureSlot {
	#structure?: EngineSnapshotDto;
	readonly #waiters = new Set<(structure?: EngineSnapshotDto) => void>();

	/**
	 * Resolves with a structure newer than `previous`: the one at hand if it differs, otherwise the next one to arrive
	 * within `waitMs`.
	 * @param previous The structure the caller already has (`undefined`: none).
	 * @param waitMs How long to wait for a new structure.
	 * @returns The structure, `undefined` on timeout.
	 */
	public next(previous: EngineSnapshotDto | undefined, waitMs: number): Promise<EngineSnapshotDto | undefined> {
		if (this.#structure && this.#structure !== previous) {
			return Promise.resolve(this.#structure);
		}
		return new Promise((resolve) => {
			const done = (structure?: EngineSnapshotDto) => {
				clearTimeout(timer);
				this.#waiters.delete(done);
				resolve(structure);
			};
			const timer = setTimeout(done, waitMs);
			this.#waiters.add(done);
		});
	}

	public set(structure: EngineSnapshotDto): void {
		this.#structure = structure;
		[...this.#waiters].forEach((waiter) => {
			waiter(structure);
		});
	}

	public get value(): EngineSnapshotDto | undefined {
		return this.#structure;
	}
}
