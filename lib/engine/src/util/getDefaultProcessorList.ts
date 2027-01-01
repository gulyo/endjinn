import type { ProcessorDto } from "@endjinn/interface";
import { KeyProcessor } from "../enumerable";

/**
 * A simple helper function that lists the Processors used by EnDjinn by default.
 */
export const getDefaultProcessorList = (args?: { debug?: boolean }): ProcessorDto[] => {
	const weightStep = 10;
	const processors: ProcessorDto[] = (
		[
			{
				address: { key: KeyProcessor.CREATE_RENDERABLE },
				weight: 10,
			},
			{
				address: { key: KeyProcessor.CREATE_RENDERER },
				weight: 20,
			},
			{
				address: { key: KeyProcessor.ASSIGN_RENDERER_TO_AREA },
				weight: 30,
			},
			{
				address: { key: KeyProcessor.CREATE_TRIGGER },
				weight: 20,
			},
			{
				address: { key: KeyProcessor.DELETE_RENDERABLE },
				weight: 40,
			},
			{
				address: { key: KeyProcessor.DELETE_RENDERER },
				weight: 40,
			},
			{
				address: { key: KeyProcessor.PURGE_RENDERER },
				weight: 40,
			},
			{
				address: { key: KeyProcessor.DELETE_TRIGGER },
				weight: 40,
			},
			{
				address: { key: KeyProcessor.PURGE_TRIGGER },
				weight: 40,
			},
			{
				address: { key: KeyProcessor.UPDATE_RENDERABLE },
				weight: 40,
			},
			{
				address: { key: KeyProcessor.CREATE_COURIER },
				weight: 50,
			},
			{
				address: { key: KeyProcessor.CREATE_INTERCEPTOR },
				weight: 50,
			},
			{
				address: { key: KeyProcessor.DELETE_INTERCEPTOR },
				weight: 50,
			},
			{
				address: { key: KeyProcessor.DELETE_COURIER },
				weight: 50,
			},
			{
				address: { key: KeyProcessor.REQUEST_STRUCTURE },
				weight: 50,
			},
		] as ProcessorDto[]
	).map((p, index) => ({
		...p,
		weight: (index + 1) * weightStep,
	}));

	if (args?.debug) {
		const debugWeight = -1000;
		return [
			{
				address: { key: KeyProcessor.DEBUG },
				weight: debugWeight,
			},
			...processors,
		];
	}

	return processors;
};
