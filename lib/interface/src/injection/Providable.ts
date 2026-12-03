import type { PUid } from "../PUid";
import type { Disposable } from "./Disposable";
import type { SystemArgs } from "./SystemArgs";
import type { Serializable } from "../communication";
import { type DTO_TYPE } from "../branding";
import type { ProvidableDto } from "./ProvidableDto";
import type { DomainArgs } from "./DomainArgs";
import type { InstructFn } from "../engine";
import type { AddressProvider } from "./AddressProvider";
import type { AddressProviderOverrideArgs } from "./AddressProviderOverrideArgs";

/**
 * A class that can be instantiated by the dependency injection system.
 */
export interface Providable extends Disposable, Serializable {
	/**
	 * Providers may set domain specific args on Providable instances
	 * @param args
	 */
	set domainArgs(args: DomainArgs);
	/**
	 * The DataTransferObject of the instance.
	 */
	readonly dto: ProvidableDto;

	readonly [DTO_TYPE]: ProvidableDto;

	/**
	 * Issue a command for the system.
	 *
	 * The InstructFn will be passed around among Providable instances, so `this`
	 * must be set properly. (Preferably an arrow function.)
	 */
	get instruct(): InstructFn;

	/**
	 * Universal unique identifier of the instance
	 */
	readonly pUid: PUid;

	/**
	 * System manipulating tool.
	 * For example Providers or Engine
	 * @param args
	 */
	set sysArgs(args: SystemArgs);

	/**
	 * Translates AddressProviderOverrideArgs to an AddressProvider,
	 * applying the instance's domain specific addressProviderOverride if set.
	 * @param args
	 */
	translateAddressProvider(args?: AddressProviderOverrideArgs): AddressProvider;
}
