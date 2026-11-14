import { ProviderName } from "@endjinn/interface";
import { generatePUid } from "@endjinn/util";
import { ProviderManager } from "../provider";
import { ContainerProvider } from "./ContainerProvider";
import { DEFAULT_DTO } from "./builderContainerProvider.constant";

/**
 * Builds a ContainerProvider instance - meaning the instance will be initialized and will have all Providers set.
 *
 * This mechanism is organized into a class, so users could override the Provider creation granually.
 */
export class BuilderContainerProvider {
	/**
	 * Main function of the class, it creates a new and initialized ContainerProvider instance
	 */
	public build(): ContainerProvider {
		const containerProvider = new ContainerProvider();

		this.setManager(containerProvider);

		return containerProvider;
	}

	/**
	 * Sets `ProviderName.MANAGER` in a ContainerProvider
	 * @param containerProvider
	 * @protected
	 */
	protected setManager(containerProvider: ContainerProvider) {
		const provider = new ProviderManager({ ...DEFAULT_DTO, pUid: generatePUid() });
		// const generatorFn: InstanceGenerator = (dto) => new ManagerDefault(dto);

		// provider.register({ generatorFn: (dto) => new ManagerDefault(dto) });

		containerProvider.set(ProviderName.MANAGER, provider);
	}
}
