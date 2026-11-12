import { z } from "zod";
import { LayoutDtoSchema } from "./LayoutDto";

/**
 * Standard structure of serializing Engines.
 */
export const EngineDtoSchema = LayoutDtoSchema.extend({
	layouts: z.array(LayoutDtoSchema).optional(),
});

/**
 * Data Transfer Object for Engine.
 *
 * `layouts` carries the serialized data of the registered Layouts; the Engine's items are
 * available in `itemContainer` and the registered Blocks in `blockContainer`.
 */
export type EngineDto = z.infer<typeof EngineDtoSchema>;
