import type { Providable } from "../injection";
import type { InstructFn } from "./InstructFn";

/**
 * Entry point for controlling the system
 */
export interface Instructor extends Providable {
	/**
	 * Issue a command for the system.
	 *
	 * The InstructFn will be passed around among Providable instances, so `this`
	 * must be set properly. (Preferably an arrow function.)
	 */
	get instruct(): InstructFn;
}
