export interface Listener<TPayload> {
	(payload?: TPayload): void;
}
