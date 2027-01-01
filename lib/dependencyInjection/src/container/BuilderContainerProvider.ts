import { ProviderName, type SystemArgs } from "@endjinn/interface";
import { generatePUid } from "@endjinn/util";
import {
	ProviderArea,
	ProviderCourier,
	ProviderEngine,
	ProviderInstructor,
	ProviderInterceptor,
	ProviderManager,
	ProviderProcessor,
	ProviderSource,
	ProviderTagged,
	ProviderTheme,
	ProviderTreeNode,
	ProviderTrigger,
	RegistryBlock,
	RegistryModule,
	RegistryRenderer,
} from "../provider";
import { ContainerProvider } from "./ContainerProvider";
import { DEFAULT_DTO } from "./builderContainerProvider.constant";

/**
 * Builds a ContainerProvider instance - meaning the instance will be initialized and will have all Providers set.
 *
 * This mechanism is organized into a class, so users could override the Provider creation gradually.
 */
export class BuilderContainerProvider {
	/**
	 * Main function of the class, it creates a new and initialized ContainerProvider instance
	 */
	public build(): ContainerProvider {
		const containerProvider = new ContainerProvider();

		const sysArgs: SystemArgs = {
			providers: containerProvider,
		};

		this.setManager(containerProvider, sysArgs);
		this.setSource(containerProvider, sysArgs);
		this.setCourier(containerProvider, sysArgs);
		this.setInterceptor(containerProvider, sysArgs);
		this.setTagged(containerProvider, sysArgs);
		this.setTheme(containerProvider, sysArgs);
		this.setTreeNode(containerProvider, sysArgs);

		this.setModule(containerProvider, sysArgs);

		this.setInstructor(containerProvider, sysArgs);

		this.setProcessor(containerProvider, sysArgs);
		this.setTrigger(containerProvider, sysArgs);
		this.setBlock(containerProvider, sysArgs);
		this.setArea(containerProvider, sysArgs);
		this.setRenderer(containerProvider, sysArgs);
		this.setEngine(containerProvider, sysArgs);

		return containerProvider;
	}

	/**
	 * Sets `ProviderName.AREA` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setArea(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new ProviderArea({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.sysArgs = sysArgs;

		containerProvider[ProviderName.AREA] = provider;
	}

	/**
	 * Sets `ProviderName.BLOCK` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setBlock(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new RegistryBlock({ ...DEFAULT_DTO, pUid: generatePUid(), manager: {} });
		provider.sysArgs = sysArgs;

		containerProvider[ProviderName.BLOCK] = provider;
	}

	/**
	 * Sets `ProviderName.COURIER` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setCourier(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new ProviderCourier({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.sysArgs = sysArgs;

		containerProvider[ProviderName.COURIER] = provider;
	}

	/**
	 * Sets `ProviderName.ENGINE` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setEngine(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new ProviderEngine({ ...DEFAULT_DTO, pUid: generatePUid() });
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
	 * Sets `ProviderName.INTERCEPTOR` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setInterceptor(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new ProviderInterceptor({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.sysArgs = sysArgs;

		containerProvider[ProviderName.INTERCEPTOR] = provider;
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

		containerProvider[ProviderName.MANAGER] = provider;
	}

	/**
	 * Sets `ProviderName.MODULE` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setModule(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new RegistryModule({ ...DEFAULT_DTO, pUid: generatePUid(), manager: {} });
		provider.sysArgs = sysArgs;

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
	 * Sets `ProviderName.RENDERER` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setRenderer(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new RegistryRenderer({ ...DEFAULT_DTO, pUid: generatePUid(), manager: {} });
		provider.sysArgs = sysArgs;

		containerProvider[ProviderName.RENDERER] = provider;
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

		containerProvider[ProviderName.TREE_NODE] = provider;
	}

	/**
	 * Sets `ProviderName.TRIGGER` in a ContainerProvider
	 * @param containerProvider
	 * @param sysArgs
	 * @protected
	 */
	protected setTrigger(containerProvider: ContainerProvider, sysArgs: SystemArgs) {
		const provider = new ProviderTrigger({ ...DEFAULT_DTO, pUid: generatePUid() });
		provider.sysArgs = sysArgs;

		containerProvider[ProviderName.TRIGGER] = provider;
	}
}
