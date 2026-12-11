import type { FC } from "react";
import type { RendererWrapperComponentProps } from "./RendererWrapperComponentProps";

export const RendererWrapperComponent: FC<RendererWrapperComponentProps> = ({ path }) => {
	return <div>{path.join(", ")}</div>;
};
