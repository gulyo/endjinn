import type { DataTransferObject, Source } from "@endjinn/interface";
import { extenderProvidable } from "@endjinn/dependency-injection";
import { Subject } from "rxjs";

export class SourceRxJs extends extenderProvidable(Subject<DataTransferObject>) implements Source {
	public override [Symbol.dispose]() {
		this.complete();
		super[Symbol.dispose]?.();
	}
}
