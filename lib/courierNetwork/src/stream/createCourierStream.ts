import type { Courier, ProvidableConstructor } from "@endjinn/interface";
import { CONTENT_TYPE_NDJSON } from "../network.constant";
import { createCourierStreaming } from "./createCourierStreaming";
import { NdjsonParser } from "./NdjsonParser";

/**
 * Creates a Courier constructor that reads the response as newline-delimited JSON: every line is a `MessageEnvelope`
 * (see `createCourierStreaming`, `NdjsonParser`).
 */
export const createCourierStream = (baseClass: ProvidableConstructor): ProvidableConstructor<Courier> =>
	createCourierStreaming(baseClass, {
		accept: CONTENT_TYPE_NDJSON,
		createParser: () => new NdjsonParser(),
	});
