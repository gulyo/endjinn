import type { Providable, PUid } from "@endjinn/interface";

export abstract class ProvidableBase implements Providable {
	abstract readonly pUid: PUid;
	abstract [Symbol.dispose](): void;
}
