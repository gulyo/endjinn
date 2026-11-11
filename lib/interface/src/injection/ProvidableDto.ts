import { z } from "zod";
import { DataTransferObjectSchema } from "../communication";
import { AddressProviderSchema } from "./AddressProvider";

export const ProvidableDtoSchema = DataTransferObjectSchema.extend(AddressProviderSchema.shape);

/**
 * Data Transfer Object for Providable
 */
export type ProvidableDto = z.infer<typeof ProvidableDtoSchema>;
