import {
	type DataTransferObject,
	type DisposeHandler,
	type DTO_TYPE,
	type Providable,
	type ProvidableDto,
	type ProviderKey,
	type PUid,
	type Serializable,
	type SystemArgs,
} from "@endjinn/interface";
import { DEFAULT_DOMAIN, generatePUid } from "@endjinn/util";
import { MissingSystemArgsError } from "../error";

export class ProvidableBase implements Providable, Serializable {
	protected _domainArgs: Record<ProviderKey, unknown> = {};
	protected _pUid: PUid;

	protected _sysArgs?: SystemArgs;

	protected readonly disposeHandlerList: DisposeHandler[] = [];

	declare readonly [DTO_TYPE]: ProvidableDto;

	public constructor(dto: Providable[typeof DTO_TYPE]) {
		this._pUid = dto.pUid ?? generatePUid();
	}

	public addDisposeHandler(handler: DisposeHandler): void {
		this.disposeHandlerList.push(handler);
	}

	set domainArgs({ domain, args }: { domain?: ProviderKey; args: unknown }) {
		this._domainArgs[domain ?? DEFAULT_DOMAIN] = args;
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
}
