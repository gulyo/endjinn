import {
	type AddressProvider,
	type DataTransferObject,
	type DisposeHandler,
	type DomainArgs,
	type DTO_TYPE,
	type Providable,
	type ProvidableDto,
	type PUid,
	type Serializable,
	type SystemArgs,
} from "@endjinn/interface";
import { DEFAULT_DOMAIN, DEFAULT_KEY, generatePUid } from "@endjinn/util";
import { MissingSystemArgsError } from "../error";

export class ProvidableBase implements Providable, Serializable {
	protected _domainArgs?: DomainArgs;
	protected _dto: Providable[typeof DTO_TYPE];
	protected _pUid: PUid;

	protected _sysArgs?: SystemArgs;

	protected readonly disposeHandlerList: DisposeHandler[] = [];

	declare readonly [DTO_TYPE]: ProvidableDto;

	public constructor(dto: Providable[typeof DTO_TYPE]) {
		this._dto = dto;
		this._pUid = this._dto.pUid ?? generatePUid();
	}

	public addDisposeHandler(handler: DisposeHandler): void {
		this.disposeHandlerList.push(handler);
	}

	set domainArgs(args: DomainArgs) {
		this._domainArgs = args;
	}

	public get pUid(): PUid {
		return this._pUid;
	}

	public serialize(): DataTransferObject {
		return {
			pUid: this.pUid,
		};
	}

	public [Symbol.dispose]() {
		this.disposeHandlerList.forEach((dh) => {
			dh();
		});
	}

	public get sysArgs(): SystemArgs {
		if (!this._sysArgs) {
			throw new MissingSystemArgsError();
		}
		return this._sysArgs;
	}

	public set sysArgs(value: SystemArgs) {
		this._sysArgs = value;
	}

	public toString(): string {
		return JSON.stringify(this.serialize());
	}

	protected translateAddressProvider(address?: AddressProvider): AddressProvider {
		return (
			this._domainArgs?.addressProviderOverride?.(address) ?? {
				domain: address?.domain ?? DEFAULT_DOMAIN,
				key: address?.key ?? DEFAULT_KEY,
			}
		);
	}
}
