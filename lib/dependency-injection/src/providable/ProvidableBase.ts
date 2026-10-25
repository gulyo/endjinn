import type { Providable, ProvidableDto, PUid } from "@endjinn/interface";
import { generatePUid } from "../tool";

export abstract class ProvidableBase implements Providable {
	protected _pUid: PUid;

	protected constructor({ pUid }: ProvidableDto) {
		this._pUid = pUid ?? generatePUid();
	}

	public get pUid(): PUid {
		return this._pUid;
	}

	public [Symbol.dispose](): void {}
}
