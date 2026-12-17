const defaultWeightDownFactor = 4;
export const DEFAULT_RENDERER_WEIGHT = Math.pow(
	2,
	Math.floor(Math.log2(Number.MAX_SAFE_INTEGER) / defaultWeightDownFactor),
);
