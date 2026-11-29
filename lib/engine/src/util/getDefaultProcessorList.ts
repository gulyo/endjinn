import type { ProcessorDto } from "@endjinn/interface";
import { KeyProcessor } from "../enumerable";

/**
 * A simple helper function that lists the Processors used by EndJinn by default.
 */
export const getDefaultProcessorList = (): ProcessorDto[] => [
	{
		address: { key: KeyProcessor.CREATE_BUCKET },
		weight: 10,
	},
];
