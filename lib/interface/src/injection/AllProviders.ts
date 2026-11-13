import { ProviderName } from "../enumerable";
import type { Provider } from "./Provider";
import type { Providable } from "./Providable";

export type AllProviders = { readonly [key in ProviderName]: Provider<Providable> };
