import type { ReducerArg } from "./ReducerArg";

export interface ReducerUpdateArg<TContent extends object = object> extends ReducerArg {
	data: TContent;
}
