import type { PUid } from "@endjinn/interface";

/**
 * Default implementation on creating PUid-s. (UUID V4 format)
 */
export const generatePUid = (): PUid => crypto.randomUUID() as PUid;
