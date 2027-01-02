import type { RelayPort } from "@app/devtool-extension/relay";

/**
 * In-memory `RelayPort`: records what is posted to it and lets a test emit incoming messages and a disconnect.
 */
export class FakePort implements RelayPort {
	readonly #disconnects: ((port: RelayPort) => void)[] = [];
	readonly #messages: ((message: unknown, port: RelayPort) => void)[] = [];
	public readonly disconnected: boolean[] = [];
	public readonly name: string;
	public readonly onDisconnect = {
		addListener: (callback: (port: RelayPort) => void) => this.#disconnects.push(callback),
	};
	public readonly onMessage = {
		addListener: (callback: (message: unknown, port: RelayPort) => void) => this.#messages.push(callback),
	};
	public readonly posted: unknown[] = [];
	public readonly sender?: { tab?: { id?: number } };

	/**
	 * @param name The port name.
	 * @param tabId The tab of `sender`, if any.
	 */
	public constructor(name: string, tabId?: number) {
		this.name = name;
		this.sender = tabId === undefined ? undefined : { tab: { id: tabId } };
	}

	public disconnect(): void {
		this.disconnected.push(true);
	}

	/**
	 * Calls the disconnect listeners, as Chrome does when the other end goes away.
	 */
	public emitDisconnect(): void {
		this.#disconnects.forEach((callback) => {
			callback(this);
		});
	}

	/**
	 * Delivers an incoming message to the listeners.
	 * @param message The message.
	 */
	public emitMessage(message: unknown): void {
		this.#messages.forEach((callback) => {
			callback(message, this);
		});
	}

	public postMessage(message: unknown): void {
		this.posted.push(message);
	}
}
