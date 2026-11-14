import { ContainerProvider } from "./ContainerProvider";
import { BuilderContainerProvider } from "./BuilderContainerProvider";

let containerProvider: ContainerProvider | undefined;

/**
 * This is a singleton factory for setting up default Providers shipped with the project.
 *
 * This function leans heavily on the shipped implementations to make the initialization
 * of EnDjinn more comfortable. Feel free to write your own, in case you had special requirements on
 * Provider level.
 */
export const getAllProviders: () => ContainerProvider = () => {
	if (containerProvider) {
		return containerProvider;
	}
	const builder = new BuilderContainerProvider();

	containerProvider = builder.build();
	return containerProvider;
};
