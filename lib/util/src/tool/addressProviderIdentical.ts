import type { AddressProviderOverride } from "@endjinn/interface";
import { DEFAULT_DOMAIN, DEFAULT_KEY } from "../constant";

export const addressProviderIdentical: AddressProviderOverride = (args) => ({
	domain: args?.address?.domain ?? DEFAULT_DOMAIN,
	key: args?.address?.key ?? DEFAULT_KEY,
});
