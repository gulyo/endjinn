import { type AllProviders, type Engine, ProviderName } from "@endjinn/interface";
import type { EngineBuilderArgs } from "./EngineBuilderArgs";
import { SnapshotCommandTranslator } from "./SnapshotCommandTranslator";

/**
 * Rebuilds an Engine from a snapshot through Providers and Commands only, so it works with any state implementation.
 *
 * Steps: provide the Engine (with the snapshot's `pUid`), run the setup hook, instruct the translated Commands in order
 * (they go through the full Instructor chain like any other Command), then call `engine.restored()`.
 */
export class EngineBuilder {
	readonly #providers: AllProviders;
	readonly #translator = new SnapshotCommandTranslator();

	public constructor(providers: AllProviders) {
		this.#providers = providers;
	}

	public async build({ engine: provideArg, setup, snapshot }: EngineBuilderArgs): Promise<Engine> {
		const engine = this.#providers[ProviderName.ENGINE].provide({
			...provideArg,
			dto: { ...provideArg.dto, pUid: snapshot.pUid },
		});
		await setup?.(engine);
		engine.instruct(this.#translator.translate(snapshot));
		await engine.restored();
		return engine;
	}
}
