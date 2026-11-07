import type { AllProviders } from "./AllProviders";
import type { Engine } from "../engine";

/**
 * A collection of system tools passed to all Providable instances.
 * This makes it possible for Providable-s to interact with each other or request new instances.
 */
export interface SystemArgs {
	/**
	 * The core instance of the application.
	 */
	engine?: Engine;
	/**
	 *
	 */
	providerContainer?: AllProviders;
}
