import type { RendererOutletComponentProps } from "./RendererOutletComponentProps";
import type { EnDjinnComponent } from "../../interface";

export const RendererOutletComponent: EnDjinnComponent<RendererOutletComponentProps> = ({ activeRenderer, id }) => {
	if (!activeRenderer) {
		return null;
	}
	return <div id={id}>{activeRenderer}</div>;
};
