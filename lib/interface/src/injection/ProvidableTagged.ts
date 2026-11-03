import type { Providable } from "./Providable";

export interface ProvidableTagged extends Providable {
	tagContainer?: Set<string | number>;
}
