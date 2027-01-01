import type { EngineDto } from "./EngineDto";
import type { EngineSnapshotDto } from "./EngineSnapshotDto";
import type { Providable } from "../injection";
import type { Courier, Transmitter } from "../messaging";
import type { Renderable, Renderer } from "../render";
import type { Manager, PathTree } from "../structure";
import type { Trigger } from "./Trigger";

/**
 * Main orchestrator of the app
 */
export interface Engine extends Providable {
	/**
	 * Adds a Courier instance to the Manager (couriers), under `courier.dto.alias` (its `pUid` when it has none).
	 * Disposing the Courier removes it and ends its Command subscription. Prefer the `CREATE_COURIER` Command.
	 * @param courier
	 */
	addCourier(courier: Courier): void;

	/**
	 * Adds a Renderable instance to the Manager (renderables)
	 * @param renderable
	 */
	addRenderable(renderable: Renderable): void;

	/**
	 * Adds a Renderer instance to the Manager (renderers)
	 * @param renderer
	 */
	addRenderer(renderer: Renderer): void;

	/**
	 * Adds a Trigger instance to the Manager (triggers)
	 * @param trigger
	 */
	addTrigger(trigger: Trigger): void;

	/**
	 * Courier instances, the channels Messages leave the Engine through, keyed by alias
	 */
	readonly couriers: Manager<Courier>;

	readonly dto: EngineDto;

	/**
	 * Returns a Renderable by path
	 * @param path
	 */
	getRenderable(path: PathTree): Renderable | undefined;

	/**
	 * Returns a Renderer by path
	 * @param path
	 */
	getRenderer(path: PathTree): Renderer | undefined;

	/**
	 * Returns a Trigger by path
	 * @param path
	 */
	getTrigger(path: PathTree): Trigger | undefined;

	/**
	 * Signals that the setup of the Engine is finished (Modules, Renderers, Triggers, ... are all in place): transmits
	 * the `MessageType.SYSTEM_INIT` Message through all registered Couriers. Call it once, as the last step of the
	 * initialization.
	 */
	ready(): Promise<void>;

	/**
	 * Renderable trees
	 */
	readonly renderables: Manager<Renderable>;

	/**
	 * Renderer trees
	 */
	readonly renderers: Manager<Renderer>;

	/**
	 * Signals that the Engine was rebuilt from a snapshot (the counterpart of `ready()`): transmits the
	 * `MessageType.SYSTEM_RESTORED` Message through all registered Couriers. Call it once, instead of `ready()`, as the
	 * last step of the rebuild.
	 */
	restored(): Promise<void>;

	/**
	 * Full snapshot: the structure plus the payloads (Module content). Flat, parent-first lists per forest.
	 * Couriers and Processors are not part of it. Never returns `dto`: it is built from the live state.
	 */
	serialize(): EngineSnapshotDto;

	/**
	 * Structure snapshot for run-time analysis: nodes, addresses, `aliasMap`s and Areas, without payloads.
	 * Flat, parent-first lists per forest.
	 */
	structure(): EngineSnapshotDto;

	/**
	 * Transmits a Message through all registered Couriers.
	 *
	 * Asynchronous, so it never blocks the caller. A Courier failing to transmit does not affect the others.
	 */
	readonly transmit: Transmitter;

	/**
	 * Trigger trees
	 */
	readonly triggers: Manager<Trigger>;
}
