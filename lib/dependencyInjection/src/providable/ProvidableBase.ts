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
	#disposeHandlers: Map<PUid, DisposeHandler> = new Map();
	#domainArgs?: DomainArgs;
	#pUid: PUid;
	#sysArgs?: SystemArgs;
	public readonly dto: Providable["dto"];

	public constructor(dto: Providable["dto"]) {
		this.dto = dto;
		this.#pUid = this.dto.pUid ?? generatePUid();
	}

	public addDisposeHandler(handler: DisposeHandler): PUid {
		const pUid = generatePUid();
		this.#disposeHandlers.set(pUid, handler);
		return pUid;
	}

	public get domainArgs(): DomainArgs | undefined {
		return this.#domainArgs;
	}

	public set domainArgs(args: DomainArgs | undefined) {
		this.#domainArgs = args;
	}

	public get instruct(): InstructFn {
		if (!this.sysArgs.engine) {
			throw new EngineIsNotSetError();
		}
		return this.sysArgs.engine.instruct;
	}

	public get pUid(): PUid {
		return this.#pUid;
	}

	public removeDisposeHandler(pUid: PUid) {
		this.#disposeHandlers.delete(pUid);
	}

	/**
	 * Structure plus the payload; the base has none, descendants add theirs on top of `structure()`.
	 */
	public serialize(): DataTransferObject {
		return this.structure();
	}

	/**
	 * A new object from the constructor `dto` with the actual `pUid`; never the `dto` itself.
	 */
	public structure(): DataTransferObject {
		return {
			...this.dto,
			pUid: this.pUid,
		};
	}

	public [Symbol.dispose]() {
		const handlers = Array.from(this.#disposeHandlers.values());
		this.#disposeHandlers.clear();
		handlers.forEach((dh) => {
			dh();
		});
	}

	public get sysArgs(): SystemArgs {
		if (!this.#sysArgs) {
			throw new MissingSystemArgsError();
		}
		return this.#sysArgs;
	}

	public set sysArgs(value: SystemArgs) {
		this.#sysArgs = value;
	}

	public toString(): string {
		return JSON.stringify(this.serialize());
	}

	public translateAddressProvider(args?: AddressProviderOverrideArgs): AddressProvider {
		return (this.#domainArgs?.addressProviderOverride ?? addressProviderIdentical)(args);
	}
}
