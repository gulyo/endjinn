import type { Observable as ObservableRxjs } from "rxjs";

/**
 * Observable following the Observable definition of rxjs.
 */
export type Observable<TPayload = unknown> = ObservableRxjs<TPayload>;
