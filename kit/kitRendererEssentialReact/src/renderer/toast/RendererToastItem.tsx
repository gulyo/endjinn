import type { ModuleToastItem } from "@endjinn/kit-module-essential";
import { TOAST_DEFAULT_VARIANT } from "./toast.constant";
import styles from "./RendererToastComponent.module.css";

/**
 * Props of {@link RendererToastItem}.
 */
export interface RendererToastItemProps {
	/** Removes the Toast from the Module; without it no dismiss button is shown. */
	dismiss?: (id: string) => void;
	item: ModuleToastItem;
}

/**
 * One Toast: the message in the colors of its variant and, unless `dismissible` is `false`, a dismiss button. Errors
 * are announced assertively (`role="alert"`), the other variants politely (`role="status"`).
 */
export const RendererToastItem = ({
	item: { id, message, variant = TOAST_DEFAULT_VARIANT, dismissible = true },
	dismiss,
}: RendererToastItemProps) => (
	<div className={`${styles["toast"]} ${styles[variant]}`} role={variant === "error" ? "alert" : "status"}>
		<span className={styles["message"]}>{message}</span>
		{dismissible && dismiss ? (
			<button
				type="button"
				className={styles["dismiss"]}
				aria-label="Dismiss"
				onClick={() => {
					dismiss(id);
				}}
			>
				×
			</button>
		) : null}
	</div>
);
