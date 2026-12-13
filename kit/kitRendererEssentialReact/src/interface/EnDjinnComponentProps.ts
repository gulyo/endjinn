import type { LifeCycleDto, Observable } from "@endjinn/interface";
import type { RendererReact } from "./RendererReact";

export type EnDjinnComponentProps<TProps extends object = object> = TProps & ComponentInner;

interface ComponentInner {
	observable: Observable<LifeCycleDto>;
	renderer: RendererReact;
}
