import type { FC } from "react";

/**
 * EnDjinn specific React component
 */
export type EnDjinnComponent<TProps extends object = object> = FC<TProps & ComponentInner>;

interface ComponentInner {
	id: string;
}
