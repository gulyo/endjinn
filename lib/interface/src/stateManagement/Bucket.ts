import type { Module } from "./Module";
import type { Manager, ManagerDto, Named } from "../structure";
import type { ModuleDto } from "./ModuleDto";

export interface Bucket extends Manager<Module<never>, ManagerDto<ModuleDto>>, Named {
	/**
	 * Human-readable unique identifier.
	 */
	readonly name: string;
}
