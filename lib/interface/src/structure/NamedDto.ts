import { z } from "zod";
import { DataTransferObjectSchema } from "../communication";
import { PathNamedSchema } from "./PathNamed";

export const NamedDtoSchema = DataTransferObjectSchema.extend({
	/**
	 * Path of the instance in the hierarchy. Last member of the path becomes the name of the Named instance
	 */
	path: PathNamedSchema,
});

export type NamedDto = z.infer<typeof NamedDtoSchema>;
