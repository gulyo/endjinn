import type { EnDjinnComponentProps } from "./EnDjinnComponentProps";
import type { Renderer } from "@endjinn/interface";
import type { DomainArgsReact } from "./DomainArgsReact";
import type { ReactNode } from "react";

/**
 * Extra properties of Renderers using React
 */
export interface RendererReact extends Renderer {
	domainArgs?: DomainArgsReact;

	/**
	 * Collection of all the properties passed to the Component
	 */
	readonly getProps: () => EnDjinnComponentProps;

	/**
	 * Additional props specific to the actual Renderer, injected into `getProps` result.
	 */
	readonly getPropsExtra?: () => object;

	/**
	 * A reference stable object that changes only when the Renderer needs update.
	 */
	readonly getSnapshot: () => object;

	readonly render: () => ReactNode;
}
