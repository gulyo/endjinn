import { type DTO_TYPE, type Manager, ProviderName, type Tagged, type TreeNode } from "@endjinn/interface";
import { generatePUid } from "@endjinn/util";
import { ProviderManager, ProviderTagged, ProviderTreeNode } from "../provider";
import { ContainerProvider } from "./ContainerProvider";
import { DEFAULT_DTO } from "./builderContainerProvider.constant";
import { ManagerDefault, TreeNodeDefault } from "../structure";
import { TaggedDefault } from "../providable";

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
		this.setTagged(containerProvider);

		return containerProvider;
	}

	/**
	 * Sets `ProviderName.MANAGER` in a ContainerProvider
	 * @param containerProvider
	 * @protected
	 */
	protected setManager(containerProvider: ContainerProvider) {
		const provider = new ProviderManager({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.register({ generatorFn: (dto: Manager[typeof DTO_TYPE]) => new ManagerDefault(dto) });

		containerProvider.set(ProviderName.MANAGER, provider);
	}

	/**
	 * Sets `ProviderName.TAGGED` in a ContainerProvider
	 * @param containerProvider
	 * @protected
	 */
	protected setTagged(containerProvider: ContainerProvider) {
		const provider = new ProviderTagged({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.register({ generatorFn: (dto: Tagged[typeof DTO_TYPE]) => new TaggedDefault(dto) });

		containerProvider.set(ProviderName.TAGGED, provider);
	}

	/**
	 * Sets `ProviderName.TREE_NODE` in a ContainerProvider
	 * @param containerProvider
	 * @protected
	 */
	protected setTreeNode(containerProvider: ContainerProvider) {
		const provider = new ProviderTreeNode({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.register({ generatorFn: (dto: TreeNode[typeof DTO_TYPE]) => new TreeNodeDefault(dto) });

		containerProvider.set(ProviderName.TREE_NODE, provider);
	}
}
