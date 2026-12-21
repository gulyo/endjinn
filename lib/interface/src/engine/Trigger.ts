import type { Alias } from "../structure";
import type { Watcher } from "./Watcher";

/**
 * A Trigger watches Renderables and executes specific actions on appropriate changes
 */
export interface Trigger<TAlias extends Alias = Alias> extends Watcher<TAlias> {
	/**
	 * The main function of the Trigger, called whenever a watched Renderable has been updated
	 */
	readonly onActivateAction: () => void;
}
