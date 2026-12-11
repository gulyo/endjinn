import {
	type LifeCycleDto,
	type Observable,
	type Providable,
	type ProvidableConstructor,
	ProviderName,
	type Source,
	type SystemArgs,
} from "@endjinn/interface";
import { UninitializedProvidablePropertyError } from "../error";
import { resolveProvider } from "../util";

/**
 * Transforms a Providable class into a Source using the wrapper pattern
 *
 * # The used casts are safe here:
 *
 * ## The only two changes from your current code:
 *  - class extends (baseClass as unknown as ProvidableConstructor<Providable>) — makes the extends target concrete so
 *  TS2415 disappears.
 *  - ... } as unknown as ProvidableConstructor<TBase & Source>; — the return cast you already added (still needed to
 *  restore the generic TBase for callers).
 *
 * ## Why this is safe and consistent
 * Runtime is unchanged — you still extend the actual baseClass; the casts are type-level only.
 * It's the standard generic-mixin workaround (the "lie the compiler can't see but is structurally true" pattern).
 * Consistent with the repo — resolveProvider.ts and vite-plugin-json-schema/generate.ts already use as unknown as, so
 * it passes the existing ESLint config.
 * Public API is clean — the .d.ts still shows ProvidableConstructor<TBase & Source>, so the anonymous class doesn't
 * leak (matching the AGENTS.md rule about keeping it out of declaration emit).
 *
 * ## One thing to be aware of
 *
 * Because the base is now typed as Providable inside the class body, super.sysArgs / super[Symbol.dispose]() are
 * checked against the Providable constraint rather than TBase. That's fine here (both are declared on Providable),
 * but it means the class body can only rely on Providable's public members — which is exactly the "restricted mixin"
 * rule the codebase already enforces, so you're in good shape.
 *
 * @param baseClass
 */
export const withSource = <TBase extends Providable = Providable>(
	baseClass: ProvidableConstructor<TBase>,
): ProvidableConstructor<TBase & Source> =>
	class extends (baseClass as unknown as ProvidableConstructor) implements Source {
		#source?: Source<LifeCycleDto>;

		public next(payload: LifeCycleDto): void {
			if (!this.#source) {
				throw new UninitializedProvidablePropertyError();
			}
			this.#source.next(payload);
		}

		public get observable(): Observable<LifeCycleDto> {
			if (!this.#source) {
				throw new UninitializedProvidablePropertyError();
			}
			return this.#source.observable;
		}

		public override [Symbol.dispose](): void {
			this.#source?.[Symbol.dispose]();
			super[Symbol.dispose]();
		}

		public override get sysArgs(): SystemArgs {
			return super.sysArgs;
		}

		public override set sysArgs(value: SystemArgs) {
			super.sysArgs = value;
			const provider = resolveProvider<Source<LifeCycleDto>>({
				providerName: ProviderName.SOURCE,
				containerProvider: this.sysArgs.providers,
			});
			this.#source = provider.provide({
				dto: {},
				...this.translateAddressProvider({ provider: ProviderName.SOURCE }),
			});
		}
	} as unknown as ProvidableConstructor<TBase & Source>;
