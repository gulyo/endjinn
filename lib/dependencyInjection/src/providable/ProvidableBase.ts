import {
	type AddressProvider,
	type AddressProviderOverrideArgs,
	type DataTransferObject,
	type DisposeHandler,
	type DomainArgs,
	type DTO_TYPE,
	type InstructFn,
	type Providable,
	type PUid,
	type Serializable,
	type SystemArgs,
} from "@endjinn/interface";
import { DEFAULT_DOMAIN, DEFAULT_KEY, generatePUid } from "@endjinn/util";
import { EngineIsNotSetError, MissingSystemArgsError } from "../error";

export class ProvidableBase implements Providable, Serializable {
	protected _domainArgs?: DomainArgs;
	protected readonly _dto: Providable[typeof DTO_TYPE];
	protected readonly _pUid: PUid;
	protected _sysArgs?: SystemArgs;

	protected readonly disposeHandlerList: DisposeHandler[] = [];

	declare public readonly [DTO_TYPE]: Providable[typeof DTO_TYPE];

	public constructor(dto: Providable[typeof DTO_TYPE]) {
		this._dto = dto;
		this._pUid = this._dto.pUid ?? generatePUid();
	}

	public addDisposeHandler(handler: DisposeHandler): void {
		this.disposeHandlerList.push(handler);
	}

	public set domainArgs(args: DomainArgs) {
		this._domainArgs = args;
	}

	public get instruct(): InstructFn {
		if (!this.sysArgs.engine) {
			throw new EngineIsNotSetError();
		}
		return this.sysArgs.engine.instruct;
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

	protected translateAddressProvider(args?: AddressProviderOverrideArgs): AddressProvider {
		return (
			this._domainArgs?.addressProviderOverride?.(args) ?? {
				domain: args?.address?.domain ?? DEFAULT_DOMAIN,
				key: args?.address?.key ?? DEFAULT_KEY,
			}
		);
	}
}
