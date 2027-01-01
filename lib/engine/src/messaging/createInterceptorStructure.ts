import {
	type EngineSnapshotDto,
	type Interceptor,
	type MessageDto,
	MessageType,
	type ProvidableConstructor,
} from "@endjinn/interface";
import { createInterceptorBase } from "./createInterceptorBase";
import { StructureMessageFactory } from "./StructureMessageFactory";

/**
 * Creates an Interceptor constructor that keeps the logic behind its Courier up to date with the Engine structure.
 *
 * Before an outbound Message it checks `engine.structure()`: when the structure changed since this Courier last sent
 * one, a `SYSTEM_STRUCTURE` Message is transmitted first, then the original Message. `SYSTEM_STRUCTURE` Messages passing
 * through (e.g. answering `REQUEST_STRUCTURE`) count as sent; `SYSTEM_SHUTDOWN` never triggers one.
 *
 * Change detection compares the identity of the Engine's cached snapshot, which is replaced only when the structure
 * changes. The last sent snapshot reference is local, unserializable mechanics: each Courier has its own Interceptor
 * instance, and a rebuilt Engine simply sends the structure again.
 */
export const createInterceptorStructure = (baseClass: ProvidableConstructor): ProvidableConstructor<Interceptor> =>
	class InterceptorStructure extends createInterceptorBase(baseClass) implements Interceptor {
		readonly #factory = new StructureMessageFactory();
		#lastSent?: EngineSnapshotDto;

		public override intercept(message: MessageDto): Promise<MessageDto[]> {
			const engine = this.sysArgs.engine;
			if (message.type === MessageType.SYSTEM_STRUCTURE) {
				this.#lastSent = message.structure;
				return Promise.resolve([message]);
			}
			if (!engine || message.type === MessageType.SYSTEM_SHUTDOWN) {
				return Promise.resolve([message]);
			}
			const structure = engine.structure();
			if (structure === this.#lastSent) {
				return Promise.resolve([message]);
			}
			this.#lastSent = structure;
			return Promise.resolve([this.#factory.create(engine, structure), message]);
		}
	};
