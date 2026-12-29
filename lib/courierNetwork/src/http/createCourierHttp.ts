import type {
	CommandDto,
	Courier,
	Observable,
	ProvidableConstructor,
	Source,
	SystemArgs,
	Transmitter,
} from "@endjinn/interface";
import { ProviderName } from "@endjinn/interface";
import { resolveProvider } from "@endjinn/dependency-injection";
import { createCourierBase } from "@endjinn/engine";
import { logger } from "@endjinn/util";
import { CommandUnwrapper } from "./CommandUnwrapper";
import type { CourierNetworkDto } from "../dto";
import { HTTP_CONTENT_TYPE_JSON, HTTP_HEADER_CONTENT_TYPE, HTTP_METHOD_POST } from "../network.constant";

/**
 * Creates a Courier constructor that POSTs every Message as JSON to `dto.url`.
 * The response body is a `MessageEnvelope` (see `CommandUnwrapper`); its Commands go to the `commands` Observable,
 * where the Engine picks them up.
 *
 * Failures (network error, non-2xx status, malformed body) are only logged: the Message is dropped, there is no retry.
 * Disposing the Courier aborts the requests in flight.
 */
export const createCourierHttp = (baseClass: ProvidableConstructor): ProvidableConstructor<Courier> =>
	class CourierHttp extends createCourierBase(baseClass) implements Courier {
		readonly #abort = new AbortController();
		#commands?: Source<CommandDto[]>;
		readonly #unwrapper = new CommandUnwrapper();
		declare public readonly dto: CourierNetworkDto;

		public override readonly transmit: Transmitter = async (message) => {
			try {
				const response = await fetch(this.dto.url, {
					body: JSON.stringify(message),
					headers: { [HTTP_HEADER_CONTENT_TYPE]: HTTP_CONTENT_TYPE_JSON, ...this.dto.headers },
					method: HTTP_METHOD_POST,
					signal: this.#abort.signal,
				});
				const envelope = await this.#unwrapper.unwrap(response);
				if (envelope && envelope.commands.length > 0) {
					this.#commands?.next(envelope.commands);
				}
			} catch (error) {
				logger.error("CourierHttp: transmission failed", error);
			}
		};

		public override get commands(): Observable<CommandDto[]> | undefined {
			return this.#commands?.observable;
		}

		public override [Symbol.dispose](): void {
			this.#abort.abort();
			this.#commands?.[Symbol.dispose]();
			this.#commands = undefined;
			super[Symbol.dispose]();
		}

		public override get sysArgs(): SystemArgs {
			return super.sysArgs;
		}

		public override set sysArgs(value: SystemArgs) {
			super.sysArgs = value;
			const provider = resolveProvider<Source<CommandDto[]>>({
				providerName: ProviderName.SOURCE,
				containerProvider: this.sysArgs.providers,
			});
			this.#commands = provider.provide({
				dto: {},
				...this.translateAddressProvider({ provider: ProviderName.SOURCE }),
			});
		}
	};
