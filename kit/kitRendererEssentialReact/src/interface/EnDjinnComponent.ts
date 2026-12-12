import type { FC } from "react";
import type { LifeCycleDto, Observable, Renderer } from "@endjinn/interface";

/**
 * EnDjinn specific React component
 */
export type EnDjinnComponent<TProps extends object = object> = FC<TProps & ComponentInner>;

interface ComponentInner {
	getSnapshot: Renderer["getSnapshot"];
	id: string;
	observable: Observable<LifeCycleDto>;
}
