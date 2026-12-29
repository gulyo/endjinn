import type { MessageSystemWarningBase } from "./MessageSystemWarningBase";
import { MessageSystemWarningType } from "../../../enumerable";
import type { PathTree } from "../../../structure";

/**
 * A Command addressed an instance with a path that does not lead to a valid target. The payload is that path.
 */
export interface MessageSystemWarningInvalidPathDto extends MessageSystemWarningBase<PathTree> {
	warning: MessageSystemWarningType.INVALID_PATH;
}
