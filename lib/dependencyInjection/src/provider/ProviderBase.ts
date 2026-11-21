import {
	type AddressProvider,
	type DomainArgs,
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
	protected readonly _domainArgsContainer: { [key in ProviderKey]?: DomainArgs } = {};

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
		const args = this._domainArgsContainer[dto.domain ?? DEFAULT_DOMAIN];
		if (args) {
			item.domainArgs = args;
		}
		return item;
	}

	public register({ generatorFn, ...rest }: ProviderRegisterArg<TItem>): void {
		const { generatorContainer, key } = this.getAddress(rest);
		generatorContainer[key] = generatorFn;
	}

	public registerGuarded(args: ProviderRegisterArg<TItem>): void {
		const { generatorContainer, key } = this.getAddress(args);
		if (generatorContainer[key]) {
			throw new ProviderDuplicateInstanceGeneratorError();
		}
		this.register(args);
	}

	public setDomainSpecificArgs({ domain, args }: { domain?: ProviderKey; args: DomainArgs }) {
		this._domainArgsContainer[domain ?? DEFAULT_DOMAIN] = args;
	}
}
