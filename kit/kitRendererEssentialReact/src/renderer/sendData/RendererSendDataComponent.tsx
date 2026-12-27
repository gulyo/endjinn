import type { RendererSendDataProps } from "./RendererSendDataProps";
import type { EnDjinnComponent } from "../../interface";
import { SEND_DATA_DEFAULT_TYPE } from "./sendData.constant";
import styles from "./RendererSendDataComponent.module.css";

/**
 * Displays a `ModuleSendData` as an HTML `button`. A click is reported through `send`; the gaps of the payload are
 * filled with defaults (`type` is `"button"`, `name` is the `pUid` of the Renderer).
 */
export const RendererSendDataComponent: EnDjinnComponent<RendererSendDataProps> = ({
	sendData: { label, type = SEND_DATA_DEFAULT_TYPE, name, disabled },
	send,
	renderer,
}) => (
	<div className={styles["sendData"]}>
		<button disabled={disabled} id={renderer.pUid} name={name ?? renderer.pUid} type={type} onClick={send}>
			{label}
		</button>
	</div>
);
