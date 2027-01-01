/**
 * Content type of the newline-delimited JSON stream the NDJSON streaming Courier (`createCourierStream`) accepts.
 */
export const CONTENT_TYPE_NDJSON = "application/x-ndjson";

/**
 * Most Messages a session keeps unread; the oldest ones are dropped beyond it.
 */
export const MESSAGE_QUEUE_CAPACITY = 1000;

/**
 * HTTP status of a response to a request whose body is not a Message.
 */
export const HTTP_STATUS_BAD_REQUEST = 400;

/**
 * HTTP status of an open envelope stream.
 */
export const HTTP_STATUS_OK = 200;
