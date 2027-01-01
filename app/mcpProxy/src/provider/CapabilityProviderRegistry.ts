import type { CapabilityProvider } from "../mcp";
import type { CapabilityProviderFactory } from "./CapabilityProviderFactory";
import { DuplicateProviderTypeError } from "./DuplicateProviderTypeError";
import type { ProviderConfig } from "./ProviderConfig";
import { UnknownProviderTypeError } from "./UnknownProviderTypeError";

/**
 * The capability provider factories the proxy knows, by type. Turns the `providers` of the configuration into
 * provider instances.
 */
export class CapabilityProviderRegistry {
	readonly #factories = new Map<string, CapabilityProviderFactory>();

	/**
	 * @throws UnknownProviderTypeError when no factory handles `config.type`.
	 */
	public create(config: ProviderConfig): CapabilityProvider {
		const factory = this.#factories.get(config.type);
		if (!factory) {
			throw new UnknownProviderTypeError(config.type, this.types);
		}
		return factory.create(config);
	}

	/**
	 * Creates one provider per configuration, in order.
	 */
	public createAll(configs: readonly ProviderConfig[]): CapabilityProvider[] {
		return configs.map((config) => this.create(config));
	}

	/**
	 * @throws DuplicateProviderTypeError when the type is already registered.
	 */
	public register<TConfig extends ProviderConfig>(factory: CapabilityProviderFactory<TConfig>): this {
		if (this.#factories.has(factory.type)) {
			throw new DuplicateProviderTypeError(factory.type);
		}
		this.#factories.set(factory.type, factory);
		return this;
	}

	/**
	 * The registered provider types.
	 */
	public get types(): string[] {
		return [...this.#factories.keys()];
	}
}
