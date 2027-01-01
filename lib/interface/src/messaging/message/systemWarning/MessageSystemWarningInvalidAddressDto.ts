import type { MessageSystemWarningBase } from "./MessageSystemWarningBase";
import { MessageSystemWarningType } from "../../../enumerable";
import type { AddressProvider } from "../../../injection";

/**
 * A Command addressed instances by a Provider address that matches none of them. The payload is that address.
 */
export interface MessageSystemWarningInvalidAddressDto extends MessageSystemWarningBase<AddressProvider> {
	warning: MessageSystemWarningType.INVALID_ADDRESS;
}
