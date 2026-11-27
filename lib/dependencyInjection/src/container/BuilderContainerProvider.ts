import {
	type Bucket,
	type DTO_TYPE,
	type Manager,
	type Module,
	ProviderName,
	type SystemArgs,
	type Tagged,
	type TreeNode,
} from "@endjinn/interface";
import { generatePUid } from "@endjinn/util";
import {
	ProviderInstructor,
	ProviderManager,
	ProviderSource,
	ProviderTagged,
	ProviderTheme,
	ProviderTreeNode,
	RegistryBlock,
	RegistryBucket,
	RegistryEngine,
	RegistryModule,
} from "../provider";
import { ContainerProvider } from "./ContainerProvider";
import { DEFAULT_DTO } from "./builderContainerProvider.constant";
import { ManagerDefault, TreeNodeDefault } from "../structure";
import { TaggedDefault } from "../providable";
import { BucketDefault, ModuleDefault } from "../state";
import { ProviderProcessor } from "../provider/ProviderProcessor";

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

		const sysArgs: SystemArgs = {
			containerProvider,
		};

		this.setManager(containerProvider, sysArgs);
		this.setSource(containerProvider, sysArgs);
		this.setTagged(containerProvider, sysArgs);
		this.setTheme(containerProvider, sysArgs);
		this.setTreeNode(containerProvider, sysArgs);

		this.setBucket(containerProvider, sysArgs);
		this.setModule(containerProvider, sysArgs);

		this.setInstructor(containerProvider, sysArgs);

		this.setProcessor(containerProvider, sysArgs);
		this.setBlock(containerProvider, sysArgs);
		this.setEngine(containerProvider, sysArgs);

		return containerProvider;
	}

	/**
	 * Sets `ProviderName.BLOCK` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setBlock(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new RegistryBlock({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.sysArgs = sysArgs;

		containerProvider[ProviderName.BLOCK] = provider;
	}

	/**
	 * Sets `ProviderName.BUCKET` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setBucket(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new RegistryBucket({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.sysArgs = sysArgs;

		provider.register({ generatorFn: (dto: Bucket[typeof DTO_TYPE]) => new BucketDefault(dto) });
		containerProvider[ProviderName.BUCKET] = provider;
	}

	/**
	 * Sets `ProviderName.ENGINE` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setEngine(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new RegistryEngine({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.sysArgs = sysArgs;

		containerProvider[ProviderName.ENGINE] = provider;
	}

	/**
	 * Sets `ProviderName.INSTRUCTOR` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setInstructor(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new ProviderInstructor({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.sysArgs = sysArgs;
		containerProvider[ProviderName.INSTRUCTOR] = provider;
	}

	/**
	 * Sets `ProviderName.MANAGER` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setManager(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new ProviderManager({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.sysArgs = sysArgs;

		provider.register({ generatorFn: (dto: Manager[typeof DTO_TYPE]) => new ManagerDefault(dto) });

		containerProvider[ProviderName.MANAGER] = provider;
	}

	/**
	 * Sets `ProviderName.MODULE` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setModule(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new RegistryModule({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.sysArgs = sysArgs;

		provider.register({ generatorFn: (dto: Module[typeof DTO_TYPE]) => new ModuleDefault(dto) });

		containerProvider[ProviderName.MODULE] = provider;
	}

	/**
	 * Sets `ProviderName.PROCESSOR` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setProcessor(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new ProviderProcessor({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.sysArgs = sysArgs;
		containerProvider[ProviderName.PROCESSOR] = provider;
	}

	/**
	 * Sets `ProviderName.SOURCE` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setSource(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new ProviderSource({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.sysArgs = sysArgs;
		containerProvider[ProviderName.SOURCE] = provider;
	}

	/**
	 * Sets `ProviderName.TAGGED` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setTagged(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new ProviderTagged({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.sysArgs = sysArgs;

		provider.register({ generatorFn: (dto: Tagged[typeof DTO_TYPE]) => new TaggedDefault(dto) });

		containerProvider[ProviderName.TAGGED] = provider;
	}

	/**
	 * Sets `ProviderName.THEME` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setTheme(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new ProviderTheme({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.sysArgs = sysArgs;
		containerProvider[ProviderName.THEME] = provider;
	}

	/**
	 * Sets `ProviderName.TREE_NODE` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setTreeNode(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new ProviderTreeNode({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.sysArgs = sysArgs;
		provider.register({ generatorFn: (dto: TreeNode[typeof DTO_TYPE]) => new TreeNodeDefault(dto) });

		containerProvider[ProviderName.TREE_NODE] = provider;
	}
}
