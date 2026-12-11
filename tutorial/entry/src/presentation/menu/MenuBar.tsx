import type { ReactElement } from "react";
import { DesignSystemPopover } from "./DesignSystemPopover";

/** The id of the popover opened from the menu bar. */
const POPOVER_ID = "design-system-popover";

/** The top menu bar of the application. */
export function MenuBar(): ReactElement {
	return (
		<header className="menubar themed">
			<span className="menubar__brand">EnDjinn</span>
			<nav aria-label="Main menu" className="menubar__nav">
				<button className="menubar__button" popoverTarget={POPOVER_ID} type="button">
					Design System
				</button>
			</nav>
			<DesignSystemPopover id={POPOVER_ID} />
		</header>
	);
}
