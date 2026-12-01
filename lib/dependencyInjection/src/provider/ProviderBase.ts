import {
	type AddressProvider,
	type DomainArgs,
	type DTO_TYPE,
	type Providable,
	type ProvidableConstructor,
	type Provider,
	type ProviderDto,
	type ProviderKey,
	type ProviderProvideArg,
	type ProviderRegisterArg,
} from "@endjinn/interface";
import { DEFAULT_DOMAIN, generatePUid } from "@endjinn/util";
import { ProviderDuplicateConstructorFunctionError, ProviderMissingInstanceGeneratorError } from "../error";
import { ProvidableBase } from "../providable";

export abstract class ProviderBase<TItem extends Providable> extends ProvidableBase implements Provider<TItem> {
	protected readonly _defaultDomain: ProviderKey;
	protected readonly _defaultKey: ProviderKey;
	protected readonly _domainArgsContainer: { [key in ProviderKey]?: DomainArgs } = {};

	protected readonly domainContainer: Record<
		ProviderKey,
		Record<ProviderKey, ProvidableConstructor<TItem[typeof DTO_TYPE]> | undefined> | undefined
	> = {};

	protected constructor(dto: ProviderDto) {
		super(dto);
		this._defaultKey = dto.defaultKey ?? generatePUid();
		this._defaultDomain = dto.defaultDomain ?? generatePUid();
	}

	protected getAddress({ domain, key }: AddressProvider) {
		const constructorContainer = (this.domainContainer[domain ?? this._defaultDomain] ??= {});
		return {
			key: key ?? this._defaultKey,
			constructorContainer,
		};
	}

	public provide({ dto, ...rest }: ProviderProvideArg<TItem>): TItem {
		const { constructorContainer, key } = this.getAddress(rest);
		if (!constructorContainer[key]) {
			throw new ProviderMissingInstanceGeneratorError();
		}
		const item = new constructorContainer[key](dto) as TItem;
		const args = this._domainArgsContainer[dto.domain ?? DEFAULT_DOMAIN];
		if (args) {
			item.domainArgs = args;
		}
		item.sysArgs = this.sysArgs;
		return item;
	}

	public register({ constructorFn, ...rest }: ProviderRegisterArg<TItem>): void {
		const { constructorContainer, key } = this.getAddress(rest);
		constructorContainer[key] = constructorFn;
	}

	public registerGuarded(args: ProviderRegisterArg<TItem>): void {
		const { constructorContainer, key } = this.getAddress(args);
		if (constructorContainer[key]) {
			throw new ProviderDuplicateConstructorFunctionError();
		}
		this.register(args);
	}

	public resolve(address: AddressProvider): ProvidableConstructor<TItem[typeof DTO_TYPE]> {
		const { constructorContainer, key } = this.getAddress(address);
		if (!constructorContainer[key]) {
			throw new ProviderMissingInstanceGeneratorError();
		}
		return constructorContainer[key];
	}

	public setDomainSpecificArgs({ domain, args }: { domain?: ProviderKey; args: DomainArgs }) {
		this._domainArgsContainer[domain ?? DEFAULT_DOMAIN] = args;
	}
}
