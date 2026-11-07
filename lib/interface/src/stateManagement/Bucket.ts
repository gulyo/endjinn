import type { Module } from "./Module";
import type { Manager, Named } from "../structure";

export interface Bucket extends Manager<Module>, Named {
	/**
	 * Human-readable unique identifier.
	 */
	readonly name: string;
}
