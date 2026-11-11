import { z } from "zod";
import { PUidSchema } from "../PUid";

export const DataTransferObjectSchema = z.object({
	/**
	 * Universal unique identifier of the instance.
	 * An empty `pUid` means new PUid should be generated.
	 */
	pUid: PUidSchema.optional(),
});

/**
 * Standard DTO object with common metadata.
 */
export type DataTransferObject = z.infer<typeof DataTransferObjectSchema>;
