import { type Providable, type Source } from "@endjinn/interface";
import { ProvidableBase } from "@endjinn/dependency-injection";
import { Observable, Subject } from "rxjs";

export class SourceRxJs<TPayload = unknown> extends ProvidableBase implements Source<TPayload> {
	public readonly observable: Observable<TPayload>;
	protected readonly subject: Subject<TPayload> = new Subject<TPayload>();

	public constructor(dto: Providable["dto"]) {
		super(dto);
		this.observable = this.subject.asObservable();
	}

	public next(payload: TPayload): void {
		this.subject.next(payload);
	}

	public override [Symbol.dispose]() {
		this.subject.complete();
		super[Symbol.dispose]();
	}
}
