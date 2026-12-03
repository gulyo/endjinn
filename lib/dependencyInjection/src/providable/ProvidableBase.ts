import {
	type AddressProvider,
	type AddressProviderOverrideArgs,
	type DataTransferObject,
	type DisposeHandler,
	type DomainArgs,
	type InstructFn,
	type Providable,
	type PUid,
	type Serializable,
	type SystemArgs,
} from "@endjinn/interface";
import { addressProviderIdentical, generatePUid } from "@endjinn/util";
import { EngineIsNotSetError, MissingSystemArgsError } from "../error";

export class ProvidableBase implements Providable, Serializable {
	protected _domainArgs?: DomainArgs;
	protected readonly _pUid: PUid;
	protected _sysArgs?: SystemArgs;

	protected readonly disposeHandlerList: DisposeHandler[] = [];

	public readonly dto: Providable["dto"];

	public constructor(dto: Providable["dto"]) {
		this.dto = dto;
		this._pUid = this.dto.pUid ?? generatePUid();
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

	public translateAddressProvider(args?: AddressProviderOverrideArgs): AddressProvider {
		return (this._domainArgs?.addressProviderOverride ?? addressProviderIdentical)(args);
	}
}
