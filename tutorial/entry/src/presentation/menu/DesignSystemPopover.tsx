import type { ReactElement } from "react";
import { DesignSystemShowcase } from "../showcase";

/** Properties of {@link DesignSystemPopover}. */
export interface DesignSystemPopoverProps {
	/** The id the invoking button targets through `popoverTarget`. */
	id: string;
}

/**
 * A native popover (light-dismiss, closes on Escape) holding the design-system showcase. The content stays
 * mounted while the popover is closed, so the selected theme remains applied.
 */
export function DesignSystemPopover({ id }: DesignSystemPopoverProps): ReactElement {
	return (
		<div className="menubar__popover" id={id} popover="auto">
			<DesignSystemShowcase />
		</div>
	);
}
