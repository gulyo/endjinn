import type { MessageDto } from "@endjinn/interface";
import {
	CONTENT_TYPE_JSON,
	CONTENT_TYPE_NDJSON,
	HTTP_HEADER_ACCEPT,
	HTTP_HEADER_CONTENT_TYPE,
} from "./support.constant";

/**
 * POSTs a Message to the Engine endpoint of the proxy like a network Courier: `streaming` asks for an NDJSON envelope
 * stream (NDJSON streaming Courier), otherwise one JSON envelope is expected (plain HTTP Courier).
 */
export const postMessage = (baseUrl: string, message: MessageDto, streaming = false): Promise<Response> =>
	fetch(`${baseUrl}/engine`, {
		body: JSON.stringify(message),
		headers: {
			[HTTP_HEADER_CONTENT_TYPE]: CONTENT_TYPE_JSON,
			...(streaming ? { [HTTP_HEADER_ACCEPT]: CONTENT_TYPE_NDJSON } : {}),
		},
		method: "POST",
	});
