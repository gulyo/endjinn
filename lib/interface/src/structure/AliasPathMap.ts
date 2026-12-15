import type { Alias } from "./Alias";
import type { PathTree } from "./PathTree";

export type AliasPathMap<TAlias extends Alias = Alias> = { [alias in TAlias]: PathTree };
