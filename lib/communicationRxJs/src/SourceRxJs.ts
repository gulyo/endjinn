import type { DataTransferObject, Listener, Source, SourceSubscription } from "@endjinn/interface";
import { ProvidableBase } from "@endjinn/dependency-injection";
import { Subject } from "rxjs";

export class SourceRxJs<TPayload extends DataTransferObject = DataTransferObject>
	extends ProvidableBase
	implements Source<TPayload>
{
	protected readonly subject: Subject<TPayload> = new Subject<TPayload>();

	public next(payload: TPayload): void {
		this.subject.next(payload);
	}

	public subscribe(observer: Listener<TPayload>): SourceSubscription {
		const subscription = this.subject.subscribe(observer);
		return () => {
			subscription.unsubscribe();
		};
	}

	public override [Symbol.dispose]() {
		this.subject.complete();
		super[Symbol.dispose]();
	}
}
