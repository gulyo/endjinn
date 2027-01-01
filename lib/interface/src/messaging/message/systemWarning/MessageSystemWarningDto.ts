import type { MessageSystemWarningInvalidAddressDto } from "./MessageSystemWarningInvalidAddressDto";
import type { MessageSystemWarningInvalidAliasDto } from "./MessageSystemWarningInvalidAliasDto";
import type { MessageSystemWarningInvalidPathDto } from "./MessageSystemWarningInvalidPathDto";

/**
 * Messages sent when the Engine could not do what a Command asked for
 */
export type MessageSystemWarningDto =
	MessageSystemWarningInvalidAddressDto | MessageSystemWarningInvalidAliasDto | MessageSystemWarningInvalidPathDto;
