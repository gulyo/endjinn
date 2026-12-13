import type { FC } from "react";
import type { EnDjinnComponentProps } from "./EnDjinnComponentProps";

/**
 * EnDjinn specific React component
 */
export type EnDjinnComponent<TProps extends object = object> = FC<EnDjinnComponentProps<TProps>>;
