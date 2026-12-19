import { type Alias, AreaDisplayFormat } from "@endjinn/interface";

/**
 * State of a Layout with Areas
 */
export type ModuleLayoutPayload<TArea extends Alias = Alias> = {
	/**
	 * Per Area state
	 */
	[area in TArea]?: {
		/**
		 * Display format of the Area
		 */
		displayFormat?: AreaDisplayFormat;
	};
};
