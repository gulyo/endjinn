import type { Providable } from "../injection";
import type { Serializable } from "../communication";

export interface Block extends Providable, Serializable {}
