import { type Providable, type Serializable } from "@endjinn/interface";
import { extenderProvidable } from "./extenderProvidable";

export class ProvidableBase extends extenderProvidable(Object) implements Providable, Serializable {}
