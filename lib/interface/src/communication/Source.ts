import type { Providable } from "../injection";
import type { SourceSubscription } from "./SourceSubsription";
import type { Listener } from "./Listener";

export interface Source<TPayload = void> extends Providable {
	next(payload?: TPayload): void;

	subscribe(observer: Listener<TPayload>): SourceSubscription;
}
