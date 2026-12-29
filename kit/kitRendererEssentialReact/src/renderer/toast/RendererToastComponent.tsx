import type { RendererToastProps } from "./RendererToastProps";
import type { EnDjinnComponent } from "../../interface";
import { RendererToastItem } from "./RendererToastItem";
import { TOAST_DEFAULT_CORNER } from "./toast.constant";
import styles from "./RendererToastComponent.module.css";

/**
 * Displays the visible Toasts of a `ModuleToast` as a stack anchored to a corner of its container DOM element.
 *
 * The anchoring is pure CSS (anchor positioning): the stack is `position: fixed`, so it takes no room and no ancestor
 * clips it, and it is placed against the element that contains it, which the stylesheet names as an anchor (scoped to
 * that element, so several Toast Renderers never meet). Inside a Layout the container is the Layout's own element: the
 * wrapper `div` (`data-container-renderer`) a Layout puts around each child has no size of its own, so it is skipped. The newest Toast is the closest to the corner.
 */
export const RendererToastComponent: EnDjinnComponent<RendererToastProps> = ({
	toast: { corner = TOAST_DEFAULT_CORNER, visible = [] },
	dismiss,
	renderer,
}) => (
	<div className={`${styles["stack"]} ${styles[corner]}`} id={renderer.pUid}>
		{visible.map((item) => (
			<RendererToastItem key={item.id} item={item} dismiss={dismiss} />
		))}
	</div>
);
