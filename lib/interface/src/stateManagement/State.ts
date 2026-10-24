import type { Providable } from "../injection";
import type { Serializable } from "../communication";

export interface State<TContent extends object> extends Providable, Serializable<TContent> {}
