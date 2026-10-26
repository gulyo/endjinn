import type { DataTransferObject, Providable, ProvidableDto, PUid, Serializable } from "@endjinn/interface";
import { generatePUid } from "@endjinn/util";

export abstract class ProvidableBase<TDto extends DataTransferObject = DataTransferObject>
	implements Providable, Serializable<TDto>
{
	protected _pUid: PUid;

	protected constructor({ pUid }: ProvidableDto) {
		this._pUid = pUid ?? generatePUid();
	}

	public get pUid(): PUid {
		return this._pUid;
	}

	public serialize(): TDto {
		return {
			pUid: this.pUid,
		} as TDto;
	}

	public [Symbol.dispose](): void {}

	public toString(): string {
		return JSON.stringify(this.serialize());
	}
}
