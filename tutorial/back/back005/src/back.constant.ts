/**
 * Path of the endpoint accepting the Messages of the HTTP Courier of step 005.
 */
export const BACK_ENDPOINT = "/back005";

/**
 * Port the back-end listens on when the `PORT` environment variable is not set.
 */
export const BACK_DEFAULT_PORT = 3005;

/**
 * HTTP status of a response to a request whose body is not a Message.
 */
export const HTTP_STATUS_BAD_REQUEST = 400;

/**
 * Largest request body (a JSON Message) the endpoint accepts.
 */
export const BACK_BODY_LIMIT = "1mb";
