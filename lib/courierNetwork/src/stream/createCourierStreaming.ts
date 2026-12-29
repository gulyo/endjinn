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
import type { CourierNetworkDto } from "../dto";
import { MessageEnvelopeParser } from "../envelope";
import {
	HTTP_CONTENT_TYPE_JSON,
	HTTP_HEADER_ACCEPT,
	HTTP_HEADER_CONTENT_TYPE,
	HTTP_METHOD_POST,
} from "../network.constant";
import type { StreamingOptions } from "./StreamingOptions";

/**
 * Creates a Courier constructor that POSTs every Message as JSON to `dto.url` and reads the response as a stream: every
 * payload the `StreamParser` of the `options` cuts out of it is a `MessageEnvelope` (as JSON), whose Commands go to the
 * `commands` Observable, where the Engine picks them up.
 *
 * `transmit` resolves as soon as the response starts, the stream is read in the background until the server ends it, so
 * transmitting never waits for the whole stream. Failures (network error, non-2xx status, unusable payload) are only
 * logged, there is no retry or reconnection. Disposing the Courier aborts the requests and streams in flight.
 */
export const createCourierStreaming = (
	baseClass: ProvidableConstructor,
	options: StreamingOptions,
): ProvidableConstructor<Courier> =>
	class CourierStreaming extends createCourierBase(baseClass) implements Courier {
		readonly #abort = new AbortController();
		#commands?: Source<CommandDto[]>;
		readonly #envelopeParser = new MessageEnvelopeParser();
		declare public readonly dto: CourierNetworkDto;

		public override readonly transmit: Transmitter = async (message) => {
			try {
				const response = await fetch(this.dto.url, {
					body: JSON.stringify(message),
					headers: {
						[HTTP_HEADER_ACCEPT]: options.accept,
						[HTTP_HEADER_CONTENT_TYPE]: HTTP_CONTENT_TYPE_JSON,
						...this.dto.headers,
					},
					method: HTTP_METHOD_POST,
					signal: this.#abort.signal,
				});
				if (!response.ok || !response.body) {
					logger.warn(`CourierStreaming: ${this.dto.url} answered ${String(response.status)}`);
					return;
				}
				void this.#read(response.body);
			} catch (error) {
				logger.error("CourierStreaming: transmission failed", error);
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

		async #read(body: ReadableStream<Uint8Array>): Promise<void> {
			const parser = options.createParser();
			try {
				const reader = body.getReader();
				const decoder = new TextDecoder();
				for (;;) {
					const { done, value } = await reader.read();
					if (done) {
						break;
					}
					this.#relay(parser.parse(decoder.decode(value, { stream: true })));
				}
				this.#relay(parser.parse(decoder.decode()));
				this.#relay(parser.flush());
			} catch (error) {
				if (!this.#abort.signal.aborted) {
					logger.error("CourierStreaming: reading the stream failed", error);
				}
			}
		}

		#relay(payloads: string[]): void {
			payloads.forEach((payload) => {
				const envelope = this.#envelopeParser.parse(payload);
				if (envelope && envelope.commands.length > 0) {
					this.#commands?.next(envelope.commands);
				}
			});
		}
	};
