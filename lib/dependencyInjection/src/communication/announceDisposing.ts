import { LifeCycleEventType, type Source } from "@endjinn/interface";
import { UninitializedProvidablePropertyError } from "../error";

/**
 * Emits `LifeCycleEventType.DISPOSING` on the given Source.
 *
 * A Source that was never initialized (`sysArgs` not set yet) has no subscribers, so there is nobody to announce to:
 * that case is skipped instead of failing the disposal. Any other error is rethrown.
 */
export const announceDisposing = (source: Source): void => {
	try {
		source.next({ type: LifeCycleEventType.DISPOSING });
	} catch (error) {
		if (!(error instanceof UninitializedProvidablePropertyError)) {
			throw error;
		}
	}
};
