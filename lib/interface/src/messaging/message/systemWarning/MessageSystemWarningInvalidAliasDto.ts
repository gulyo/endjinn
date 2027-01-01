import type { MessageSystemWarningBase } from "./MessageSystemWarningBase";
import { MessageSystemWarningType } from "../../../enumerable";
import type { Alias } from "../../../structure";

/**
 * A Command addressed an instance with an alias that does not lead to a valid target, or created one under an alias
 * that is already taken. The payload is that alias.
 */
export interface MessageSystemWarningInvalidAliasDto extends MessageSystemWarningBase<Alias> {
	warning: MessageSystemWarningType.INVALID_ALIAS;
}
