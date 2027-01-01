import { type MessageDto, MessageType, type PUid } from "@endjinn/interface";
import { EngineSession } from "./EngineSession";
import type { EngineRegistryListener } from "./EngineRegistryListener";
import { UnknownEngineError } from "./UnknownEngineError";

/**
 * The Engine sessions of the proxy, keyed by Engine id. A session starts with the first Message of an Engine and ends
 * with its `SYSTEM_SHUTDOWN` Message. Listeners hear about new and ended sessions and new structures.
 */
export class EngineSessionRegistry {
	readonly #listeners = new Set<EngineRegistryListener>();
	readonly #sessions = new Map<PUid, EngineSession>();

	public dispose(): void {
		this.#sessions.forEach((session) => {
			session.dispose();
		});
		this.#sessions.clear();
		this.#listeners.clear();
	}

	/**
	 * @throws UnknownEngineError when no session exists for `engineId`.
	 */
	public get(engineId: string): EngineSession {
		const session = this.#sessions.get(engineId as PUid);
		if (!session) {
			throw new UnknownEngineError(engineId);
		}
		return session;
	}

	public list(): EngineSession[] {
		return [...this.#sessions.values()];
	}

	/**
	 * Routes a Message to the session of its Engine, creating or ending the session when needed.
	 * @returns The session of the Engine (already disposed after `SYSTEM_SHUTDOWN`).
	 */
	public receive(message: MessageDto): EngineSession {
		const engineId = message.header.engineId;
		let session = this.#sessions.get(engineId);
		if (!session) {
			session = new EngineSession(engineId);
			this.#sessions.set(engineId, session);
			this.#notify((listener) => {
				listener.onSessionsChanged();
			});
		}
		session.receive(message);
		if (message.type === MessageType.SYSTEM_STRUCTURE) {
			this.#notify((listener) => {
				listener.onStructure(engineId);
			});
		}
		if (message.type === MessageType.SYSTEM_SHUTDOWN) {
			this.#end(session);
		}
		return session;
	}

	/**
	 * @returns The function that removes the listener.
	 */
	public subscribe(listener: EngineRegistryListener): () => void {
		this.#listeners.add(listener);
		return () => {
			this.#listeners.delete(listener);
		};
	}

	#end(session: EngineSession): void {
		this.#sessions.delete(session.engineId);
		session.dispose();
		this.#notify((listener) => {
			listener.onSessionsChanged();
		});
	}

	#notify(call: (listener: EngineRegistryListener) => void): void {
		[...this.#listeners].forEach(call);
	}
}
