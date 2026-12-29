import type { Courier, ProvidableConstructor } from "@endjinn/interface";
import { CONTENT_TYPE_EVENT_STREAM } from "../network.constant";
import { createCourierStreaming } from "./createCourierStreaming";
import { SseParser } from "./SseParser";

/**
 * Creates a Courier constructor that reads the response as Server-Sent Events: the `data` of every event is a
 * `MessageEnvelope` (see `createCourierStreaming`, `SseParser`).
 */
export const createCourierSse = (baseClass: ProvidableConstructor): ProvidableConstructor<Courier> =>
	createCourierStreaming(baseClass, {
		accept: CONTENT_TYPE_EVENT_STREAM,
		createParser: () => new SseParser(),
	});
