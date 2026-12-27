import type { RendererSendDataSnapshot } from "./RendererSendDataSnapshot";

/**
 * Props of the sendData Renderer component - the snapshot holds the payload of a `ModuleSendData` under the
 * `sendData` alias.
 */
export interface RendererSendDataProps extends RendererSendDataSnapshot {
	/** Transmits the data of the Modules bound to the Renderer. */
	send?: () => void;
}
