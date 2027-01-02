import {
	type CommandDto,
	type Courier,
	type Observable,
	type ProvidableConstructor,
	ProviderName,
	type Source,
	type SystemArgs,
	type Transmitter,
} from "@endjinn/interface";
import { resolveProvider } from "@endjinn/dependency-injection";
import { createCourierBase } from "@endjinn/engine";
import { type DevtoolsBridge, DevtoolsBridgeWindow, PanelRequestReader } from "../bridge";
import { BridgeSource } from "../enumerable";

/**
 * Creates a Courier constructor that connects its Engine to the EnDjinn DevTools extension.
 *
 * `transmit` posts every Message, tagged with the Engine's `pUid`, to the page's `window` (`DevtoolsBridgeWindow`),
 * where the extension's content script picks it up. Put `KeyInterceptor.STRUCTURE` in its chain to deliver the Engine
 * structure whenever it changes. Panel requests coming back through the bridge are filtered by `PanelRequestReader`
 * and the accepted Commands go to the Engine through `commands`.
 *
 * The bridge and the private Command `Source` are created as `sysArgs` is set and disposed with the Courier: both are
 * unserializable mechanics. Outside a browser the Courier transmits nowhere.
 */
export const createCourierDevtools = (baseClass: ProvidableConstructor): ProvidableConstructor<Courier> =>
	class CourierDevtools extends createCourierBase(baseClass) implements Courier {
		#bridge?: DevtoolsBridge;
		#commands?: Source<CommandDto[]>;
		readonly #reader = new PanelRequestReader();

		public override readonly transmit: Transmitter = async (message) => {
			this.#bridge?.post({ engine: this.sysArgs.engine?.pUid, message, source: BridgeSource.PAGE });
			await Promise.resolve();
		};

		public override get commands(): Observable<CommandDto[]> | undefined {
			return this.#commands?.observable;
		}

		public override [Symbol.dispose](): void {
			this.#release();
			super[Symbol.dispose]();
		}

		public override get sysArgs(): SystemArgs {
			return super.sysArgs;
		}

		public override set sysArgs(value: SystemArgs) {
			super.sysArgs = value;
			this.#release();
			const provider = resolveProvider<Source<CommandDto[]>>({
				providerName: ProviderName.SOURCE,
				containerProvider: this.sysArgs.providers,
			});
			this.#commands = provider.provide({
				dto: {},
				...this.translateAddressProvider({ provider: ProviderName.SOURCE }),
			});
			this.#bridge = new DevtoolsBridgeWindow();
			this.#bridge.listen((data) => {
				this.#receive(data);
			});
		}

		#receive(data: unknown): void {
			const commands = this.#reader.read(data, this.sysArgs.engine?.pUid);
			if (commands) {
				this.#commands?.next(commands);
			}
		}

		#release(): void {
			this.#bridge?.[Symbol.dispose]();
			this.#bridge = undefined;
			this.#commands?.[Symbol.dispose]();
			this.#commands = undefined;
		}
	};
