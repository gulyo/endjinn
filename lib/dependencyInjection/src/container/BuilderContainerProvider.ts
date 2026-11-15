import { type ManagerDto, ProviderName } from "@endjinn/interface";
import { generatePUid } from "@endjinn/util";
import { ProviderManager, ProviderTreeNode } from "../provider";
import { ContainerProvider } from "./ContainerProvider";
import { DEFAULT_DTO } from "./builderContainerProvider.constant";
import { ManagerDefault } from "../manager";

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
		this.setTreeNode(containerProvider);

		return containerProvider;
	}

	/**
	 * Sets `ProviderName.MANAGER` in a ContainerProvider
	 * @param containerProvider
	 * @protected
	 */
	protected setManager(containerProvider: ContainerProvider) {
		const provider = new ProviderManager({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.register({ generatorFn: (dto: ManagerDto) => new ManagerDefault(dto) });

		containerProvider.set(ProviderName.MANAGER, provider);
	}

	/**
	 * Sets `ProviderName.TREE_NODE` in a ContainerProvider
	 * @param containerProvider
	 * @protected
	 */
	protected setTreeNode(containerProvider: ContainerProvider) {
		const treeNode = new ProviderTreeNode({ ...DEFAULT_DTO, pUid: generatePUid() });

		containerProvider.set(ProviderName.TREE_NODE, treeNode);
	}
}
