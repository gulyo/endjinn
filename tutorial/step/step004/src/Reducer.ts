import {
	type CommandUpdateRenderableDto,
	CommandType,
	type Courier,
	type Engine,
	type MessageDataDto,
	type MessageDto,
	MessageType,
	type PathTree,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import type { ModuleMarkdownPayload } from "@endjinn/kit-module-essential";
import { MessageMarkdownFormatter } from "./MessageMarkdownFormatter";
import { DATA_MODULE_PATH, SYS_MODULE_PATH } from "./reducer.constant";

/**
 * Signs up to a Courier (the `CourierDirect` of the step 003 Engine) and reduces its Messages into the state of the
 * Modules behind the sysRenderer and the dataRenderer: `SYSTEM_INIT` Messages show their header as system information,
 * `DATA` Messages update both outputs: the system information from their header and the collected data. Other Message types are ignored.
 *
 * It keeps no state but the subscription: the displayed text lives in the Module payloads.
 */
export class Reducer {
	readonly #engine: Engine;
	readonly #formatter = new MessageMarkdownFormatter();
	readonly #subscription: ReturnType<Courier["observable"]["subscribe"]>;

	public constructor(engine: Engine, courier: Courier) {
		this.#engine = engine;
		this.#subscription = courier.observable.subscribe((message) => {
			this.#reduce(message);
		});
	}

	/**
	 * Ends the subscription to the Courier.
	 */
	public dispose(): void {
		this.#subscription.unsubscribe();
	}

	#reduce(message: MessageDto): void {
		switch (message.type) {
			case MessageType.SYSTEM_INIT:
				this.#show(SYS_MODULE_PATH, this.#formatter.formatSystem(message));
				break;
			case MessageType.DATA:
				this.#show(SYS_MODULE_PATH, this.#formatter.formatSystem(message));
				this.#show(DATA_MODULE_PATH, this.#formatter.formatData(message as MessageDataDto));
				break;
			default:
				break;
		}
	}

	#show(path: PathTree, primitive: string): void {
		this.#engine.instruct([
			{
				...commandHeader(),
				type: CommandType.UPDATE_RENDERABLE,
				path,
				payload: { primitive },
			} satisfies CommandUpdateRenderableDto<ModuleMarkdownPayload>,
		]);
	}
}
