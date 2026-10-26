import type {
	DataTransferObject,
	InstanceGenerator,
	Providable,
	Provider,
	ProviderAddress,
	ProviderDto,
	ProviderKey,
	ProviderProvideArg,
	ProviderRegisterArg,
} from "@endjinn/interface";
import { generatePUid } from "@endjinn/util";
import { ProvidableBase } from "../providable";
import { ProviderDuplicateInstanceGeneratorError, ProviderMissingInstanceGeneratorError } from "../error";

export abstract class ProviderBase<
	TItem extends Providable,
	TConstructorArgs extends object | undefined = undefined,
	TDto extends DataTransferObject = DataTransferObject,
>
	extends ProvidableBase<TDto>
	implements Provider<TItem, TConstructorArgs>
{
	protected readonly _defaultDomain: ProviderKey;
	protected readonly _defaultKey: ProviderKey;

	protected readonly domainContainer: Record<
		ProviderKey,
		Record<ProviderKey, InstanceGenerator<TItem, TConstructorArgs> | undefined> | undefined
	> = {};

	protected constructor(args: ProviderDto) {
		super(args);
		this._defaultKey = args.defaultKey ?? generatePUid();
		this._defaultDomain = args.defaultDomain ?? generatePUid();
	}

	protected getAddress({ domain, key }: ProviderAddress) {
		const generatorContainer = (this.domainContainer[domain ?? this._defaultDomain] ??= {});
		return {
			key: key ?? this._defaultKey,
			generatorContainer,
		};
	}

	public provide({ args, ...rest }: ProviderProvideArg<TConstructorArgs>): TItem {
		const { generatorContainer, key } = this.getAddress(rest);
		if (!generatorContainer[key]) {
			throw new ProviderMissingInstanceGeneratorError();
		}
		return generatorContainer[key](args);
	}

	public register({ generatorFn, ...rest }: ProviderRegisterArg<TItem, TConstructorArgs>): void {
		const { generatorContainer, key } = this.getAddress(rest);
		if (generatorContainer[key]) {
			throw new ProviderDuplicateInstanceGeneratorError();
		}
		generatorContainer[key] = generatorFn;
	}
}
