import type { MessageDto } from "@endjinn/interface";
import type { ReactElement } from "react";
import styles from "./MessageLog.module.css";
import { MessageFormatter } from "../model";

const formatter = new MessageFormatter();

/**
 * One Message of the log: time, counter, type and action, optionally the payload.
 * @param props.message The Message.
 * @param props.showPayload Whether the payload is shown.
 */
export function MessageEntry({ message, showPayload }: { message: MessageDto; showPayload: boolean }): ReactElement {
	return (
		<li className={styles["entry"]}>
			<div className={styles["summary"]}>
				<span className={styles["meta"]}>{formatter.time(message)}</span>
				<span className={styles["meta"]}>{`#${String(message.header.counter)}`}</span>
				<span className={styles["type"]}>{message.type}</span>
				{message.action !== undefined && <span className={styles["action"]}>{message.action}</span>}
			</div>
			{showPayload && <pre className={styles["payload"]}>{JSON.stringify(formatter.payload(message), null, "\t")}</pre>}
		</li>
	);
}
