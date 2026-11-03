import type { DataTransferObject, Listener, ProvidableDto, Source, SourceSubscription } from "@endjinn/interface";
import { ProvidableBase } from "@endjinn/dependency-injection";
import { Observable as ObservableRxJs, Subject, takeUntil } from "rxjs";

export class SourceRxJs<TItem extends DataTransferObject = DataTransferObject>
	extends ProvidableBase
	implements Source<TItem>
{
	#observable: ObservableRxJs<TItem>;
	#subject: Subject<TItem> = new Subject();
	#unsubscribe: Subject<void> = new Subject();

	public constructor(args: ProvidableDto) {
		super(args);

		this.#observable = this.#subject.pipe(takeUntil(this.#unsubscribe));
	}

	next(payload: TItem): void {
		this.#subject.next(payload);
		throw new Error("Method not implemented.");
	}

	subscribe(observer: Listener<TItem>): SourceSubscription {
		return this.#observable.subscribe(observer);
	}

	public override [Symbol.dispose]() {
		this.#unsubscribe.next();
		super[Symbol.dispose]();
	}
}
