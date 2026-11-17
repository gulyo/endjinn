import {
	type AddressProvider,
	type DTO_TYPE,
	type InstanceGenerator,
	type Providable,
	type Provider,
	type ProviderDto,
	type ProviderKey,
	type ProviderProvideArg,
	type ProviderRegisterArg,
} from "@endjinn/interface";
import { DEFAULT_DOMAIN, generatePUid } from "@endjinn/util";
import { ProviderDuplicateInstanceGeneratorError, ProviderMissingInstanceGeneratorError } from "../error";
import { ProvidableBase } from "../providable";

export abstract class ProviderBase<TItem extends Providable> extends ProvidableBase implements Provider<TItem> {
	protected readonly _defaultDomain: ProviderKey;
	protected readonly _defaultKey: ProviderKey;
	protected readonly _domainArgsContainer: Record<ProviderKey, unknown> = {};

	protected readonly domainContainer: Record<
		ProviderKey,
		Record<ProviderKey, InstanceGenerator<TItem[typeof DTO_TYPE]> | undefined> | undefined
	> = {};

	protected constructor(dto: ProviderDto) {
		super(dto);
		this._defaultKey = dto.defaultKey ?? generatePUid();
		this._defaultDomain = dto.defaultDomain ?? generatePUid();
	}

	protected getAddress({ domain, key }: AddressProvider) {
		const generatorContainer = (this.domainContainer[domain ?? this._defaultDomain] ??= {});
		return {
			key: key ?? this._defaultKey,
			generatorContainer,
		};
	}

	public provide<TItemOverride extends TItem = TItem>({
		dto,
		...rest
	}: ProviderProvideArg<TItemOverride[typeof DTO_TYPE]>): TItemOverride {
		const { generatorContainer, key } = this.getAddress(rest);
		if (!generatorContainer[key]) {
			throw new ProviderMissingInstanceGeneratorError();
		}
		const item = generatorContainer[key](dto) as TItemOverride;
		item.sysArgs = this.sysArgs;
		if (this._domainArgs[dto.domain ?? DEFAULT_DOMAIN]) {
			item.domainArgs = this._domainArgs[dto.domain ?? DEFAULT_DOMAIN];
		}
		return item;
	}

	public register({ generatorFn, ...rest }: ProviderRegisterArg<TItem>): void {
		const { generatorContainer, key } = this.getAddress(rest);
		if (generatorContainer[key]) {
			throw new ProviderDuplicateInstanceGeneratorError();
		}
		generatorContainer[key] = generatorFn;
	}

	public setDomainArgs({ domain, args }: { domain?: ProviderKey; args: unknown }) {
		this._domainArgsContainer[domain ?? DEFAULT_DOMAIN] = args;
	}
}
