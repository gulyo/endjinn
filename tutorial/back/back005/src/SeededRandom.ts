import {
	FNV_OFFSET_BASIS,
	FNV_PRIME,
	MULBERRY_INCREMENT,
	MULBERRY_OR,
	MULBERRY_SHIFT_A,
	MULBERRY_SHIFT_B,
	MULBERRY_SHIFT_C,
	UINT32_RANGE,
} from "./seededRandom.constant";

/**
 * Deterministic pseudo random numbers: the same seed text gives the same sequence (FNV-1a hash seeding a mulberry32
 * generator).
 */
export class SeededRandom {
	#state: number;

	/**
	 * @param seed any text
	 */
	public constructor(seed: string) {
		let hash = FNV_OFFSET_BASIS;
		for (const char of seed) {
			hash = Math.imul(hash ^ (char.codePointAt(0) ?? 0), FNV_PRIME);
		}
		this.#state = hash >>> 0;
	}

	/**
	 * @returns the next number in [0, 1)
	 */
	public next(): number {
		this.#state = (this.#state + MULBERRY_INCREMENT) >>> 0;
		let value = this.#state;
		value = Math.imul(value ^ (value >>> MULBERRY_SHIFT_A), value | 1);
		value ^= value + Math.imul(value ^ (value >>> MULBERRY_SHIFT_B), value | MULBERRY_OR);
		return ((value ^ (value >>> MULBERRY_SHIFT_C)) >>> 0) / UINT32_RANGE;
	}
}
