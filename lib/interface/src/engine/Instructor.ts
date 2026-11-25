import type { Providable } from "../injection";
import type { InstructFn } from "./InstructFn";
import { type DTO_TYPE } from "../branding";
import type { InstructorDto } from "./InstructorDto";
import type { ProcessorDto } from "./ProcessorDto";

/**
 * Entry point for controlling the system
 */
export interface Instructor extends Providable {
	/**
	 * Adds a new Processor to the Instructor
	 * @param dto
	 */
	addProcessor(dto: ProcessorDto | ProcessorDto[]): void;

	readonly [DTO_TYPE]: InstructorDto;

	/**
	 * Issue a command for the system.
	 *
	 * The InstructFn will be passed around among Providable instances, so `this`
	 * must be set properly. (Preferably an arrow function.)
	 */
	get instruct(): InstructFn;
}
