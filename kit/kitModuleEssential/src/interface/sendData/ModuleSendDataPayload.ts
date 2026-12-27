import type { Alias } from "@endjinn/interface";
import type { ModuleSendDataType } from "./ModuleSendDataType";

/**
 * State of a button that sends the data of the Modules bound to its Renderer. `label` is the text of the button, the
 * optional `disabled`, `name` and `type` mirror the attributes of the HTML `button` element with the same name; the
 * Renderer fills the gaps with defaults.
 */
export interface ModuleSendDataPayload {
	/**
	 * The `Alias` stored as `action` in the transmitted `DATA` Message, so the receiving logic knows which button was
	 * clicked
	 */
	action?: Alias;
	/**
	 * Flag that disables the button
	 */
	disabled?: boolean;
	/**
	 * Text of the button
	 */
	label: string;
	/**
	 * The `name` attribute
	 */
	name?: string;
	/**
	 * The `type` attribute; the Renderer defaults to `"button"`
	 */
	type?: ModuleSendDataType;
}
