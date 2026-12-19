import type { EnDjinnComponentProps } from "./EnDjinnComponentProps";
import type { Alias, Renderer } from "@endjinn/interface";
import type { DomainArgsReact } from "./DomainArgsReact";
import type { ReactNode } from "react";
import type { Snapshot } from "./Snapshot";

/**
 * Extra properties of Renderers using React
 */
export interface RendererReact<TAlias extends Alias = Alias> extends Renderer<TAlias> {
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
	readonly getSnapshot: () => Snapshot<TAlias>;

	/**
	 * Replaces the snapshot with a new object (same content), so React re-renders the Renderer.
	 * Meant for Renderers whose output depends on more than their Renderables (e.g. Layouts and their Areas).
	 */
	readonly refreshSnapshot: () => void;

	readonly render: () => ReactNode;
}
