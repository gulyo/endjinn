import type { MessageDto } from "@endjinn/interface";
import type { ReactElement } from "react";
import { MessageEntry } from "./MessageEntry";
import styles from "./MessageLog.module.css";

/**
 * The Message log of one Engine, newest first.
 * @param props.messages The Messages, oldest first.
 * @param props.showPayload Whether each entry shows the Message payload.
 */
export function MessageLog({
	messages,
	showPayload,
}: {
	messages: readonly MessageDto[];
	showPayload: boolean;
}): ReactElement {
	return (
		<ol className={styles["log"]}>
			{[...messages].reverse().map((message) => (
				<MessageEntry key={message.header.pUid} message={message} showPayload={showPayload} />
			))}
		</ol>
	);
}
